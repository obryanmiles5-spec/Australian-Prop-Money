import nodemailer from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';

export const SITE_CANONICAL_EMAIL = 'info@australianpropmoney.org';

export interface ZohoMailOptions {
  to?: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  senderLabel?: string;
  priority?: 'high' | 'normal' | 'low';
}

export interface ZohoDispatchResult {
  success: boolean;
  messageId?: string;
  simulated?: boolean;
  hostUsed?: string;
  error?: string;
}

interface SmtpCandidate {
  host: string;
  port: number;
  secure: boolean;
}

/**
 * Escapes untrusted text before inserting into HTML email templates.
 */
export function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Strips CR/LF and control characters from email header fields (subject, display names, etc.).
 */
export function sanitizeHeaderValue(value: unknown, maxLength = 200): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[\r\n\0\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Basic strict email validation to prevent malformed recipients or header injection.
 */
export function isValidEmail(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed.length < 5 || trimmed.length > 254 || /[\r\n\s]/.test(trimmed)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/**
 * Builds an ordered list of Zoho SMTP endpoints so Australian (.com.au) and Global (.com)
 * Zoho tenants automatically succeed without manual trial-and-error.
 */
function getZohoSmtpCandidates(): SmtpCandidate[] {
  const configuredHost = sanitizeHeaderValue(process.env.SMTP_HOST || '', 120);
  const configuredPort = parseInt(process.env.SMTP_PORT || '465', 10);
  const validPort = Number.isFinite(configuredPort) && configuredPort > 0 ? configuredPort : 465;
  const configuredSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : validPort === 465;

  const primaryHost = configuredHost || 'smtp.zoho.com.au';
  const alternateHost =
    primaryHost === 'smtp.zoho.com.au' ? 'smtp.zoho.com' : 'smtp.zoho.com.au';

  const rawCandidates: SmtpCandidate[] = [
    { host: primaryHost, port: validPort, secure: configuredSecure },
    { host: alternateHost, port: 465, secure: true },
    { host: primaryHost, port: 587, secure: false },
    { host: alternateHost, port: 587, secure: false },
  ];

  // Deduplicate host+port+secure combinations while preserving order
  const seen = new Set<string>();
  return rawCandidates.filter((c) => {
    const key = `${c.host}:${c.port}:${c.secure}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildTransporter(candidate: SmtpCandidate, user: string, pass: string) {
  const transportOptions: SMTPTransport.Options = {
    host: candidate.host,
    port: candidate.port,
    secure: candidate.secure,
    auth: { user, pass },
    tls: {
      rejectUnauthorized: true,
      minVersion: 'TLSv1.2',
    },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 10000,
  };
  return nodemailer.createTransport(transportOptions);
}

function buildNodemailerMessage(options: ZohoMailOptions, smtpUser: string) {
  const recipient = options.to || process.env.NOTIFICATION_EMAIL || SITE_CANONICAL_EMAIL;
  const fromAddress =
    isValidEmail(process.env.SMTP_FROM) ? process.env.SMTP_FROM.trim() : smtpUser;
  const senderLabel = sanitizeHeaderValue(options.senderLabel || 'Australian Prop Money', 80).replace(
    /"/g,
    ''
  );
  const cleanSubject = sanitizeHeaderValue(options.subject, 200);
  const uniqueMessageId = `<${Date.now()}.${Math.random().toString(36).substring(2, 10)}@australianpropmoney.org>`;

  // Note: Omit X-Auto-Response-Suppress and artificial X-Mailer headers so Zoho Mail's
  // Smart Inbox classifies orders as direct Primary Inbox messages and triggers instant push alerts.
  return {
    from: `"${senderLabel}" <${fromAddress}>`,
    to: recipient,
    replyTo: options.replyTo ? sanitizeHeaderValue(options.replyTo, 200) : fromAddress,
    subject: cleanSubject,
    html: options.html,
    text: options.text,
    messageId: uniqueMessageId,
    priority: options.priority || 'high',
  };
}

/**
 * Dispatches one or more emails over a single authenticated Zoho SMTP connection
 * with automatic regional host (.com.au / .com) and port (465 / 587) failover.
 */
export async function sendZohoMailBatch(
  messages: ZohoMailOptions[]
): Promise<ZohoDispatchResult[]> {
  if (messages.length === 0) return [];

  const user = (process.env.SMTP_USER || process.env.SMTP_FROM || SITE_CANONICAL_EMAIL).trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!pass) {
    console.warn(
      `[Zoho Mail] SMTP_PASS is not configured in environment variables. ${messages.length} email(s) simulated.`
    );
    return messages.map(() => ({
      success: true,
      simulated: true,
      error: 'SMTP_PASS not configured in environment variables.',
    }));
  }

  const candidates = getZohoSmtpCandidates();
  let lastError = 'Zoho SMTP connection failed';

  for (const candidate of candidates) {
    const transporter = buildTransporter(candidate, user, pass);
    try {
      const results: ZohoDispatchResult[] = [];
      for (let i = 0; i < messages.length; i++) {
        const msg = messages[i];
        try {
          const info = await transporter.sendMail(buildNodemailerMessage(msg, user));
          console.log(
            `[Zoho Mail] Delivered via ${candidate.host}:${candidate.port} to ${msg.to || SITE_CANONICAL_EMAIL} [${info.messageId}]`
          );
          results.push({
            success: true,
            messageId: info.messageId,
            hostUsed: `${candidate.host}:${candidate.port}`,
          });
        } catch (sendErr: unknown) {
          // If the very first message failed (auth/connect/TLS), try the next Zoho candidate
          if (i === 0) {
            throw sendErr;
          }
          // Subsequent messages (e.g. optional customer receipt) fail gracefully without failing the batch
          const msgText = sendErr instanceof Error ? sendErr.message : 'Secondary email failed';
          console.error(`[Zoho Mail] Secondary email failed on ${candidate.host}:`, msgText);
          results.push({ success: false, error: msgText });
        }
      }
      transporter.close();
      return results;
    } catch (err: unknown) {
      transporter.close();
      lastError = err instanceof Error ? err.message : 'Zoho SMTP dispatch failed';
      console.warn(
        `[Zoho Mail] Candidate ${candidate.host}:${candidate.port} failed (${lastError}). Trying next endpoint...`
      );
    }
  }

  console.error('[Zoho Mail] All Zoho SMTP endpoints failed:', lastError);
  return messages.map(() => ({
    success: false,
    error: lastError,
  }));
}

/**
 * Convenience helper for single-message Zoho SMTP dispatch.
 */
export async function sendZohoMail(options: ZohoMailOptions): Promise<ZohoDispatchResult> {
  const [result] = await sendZohoMailBatch([options]);
  return result || { success: false, error: 'Empty dispatch batch' };
}
