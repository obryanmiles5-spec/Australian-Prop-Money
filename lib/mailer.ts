import nodemailer from 'nodemailer';

export interface OutgoingMailOptions {
  to?: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}

export interface MailDispatchResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

export function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeaderValue(value: unknown, maxLength = 200): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[\r\n\0\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed.length < 5 || trimmed.length > 254 || /[\r\n\s]/.test(trimmed)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function getSiteUrl(): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return siteUrl ? siteUrl.replace(/\/+$/, '') : '';
}

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
}

function getSmtpConfig(): { config?: SmtpConfig; missing: string[] } {
  const host = process.env.SMTP_HOST?.trim() || '';
  const portRaw = process.env.SMTP_PORT?.trim() || '';
  const user = process.env.SMTP_USER?.trim() || '';
  const pass = process.env.SMTP_PASS?.trim() || '';
  const from = process.env.SMTP_FROM?.trim() || '';

  const missing: string[] = [];
  if (!host) missing.push('SMTP_HOST');
  if (!portRaw || !Number.isFinite(Number(portRaw)) || Number(portRaw) <= 0) {
    missing.push('SMTP_PORT');
  }
  if (!user) missing.push('SMTP_USER');
  if (!pass) missing.push('SMTP_PASS');
  if (!from) missing.push('SMTP_FROM');

  if (missing.length > 0) {
    return { missing };
  }

  const port = Number(portRaw);
  return {
    missing: [],
    config: {
      host,
      port,
      secure: port === 465,
      user,
      pass,
      from,
    },
  };
}

export async function sendMailBatch(messages: OutgoingMailOptions[]): Promise<MailDispatchResult[]> {
  if (messages.length === 0) return [];

  const { config, missing } = getSmtpConfig();
  if (!config) {
    const errMsg = `Missing or invalid SMTP environment configuration: ${missing.join(', ')}`;
    console.error(`[Mailer] ${errMsg}`);
    return messages.map(() => ({ success: false, error: errMsg }));
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    tls: {
      minVersion: 'TLSv1.2',
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  const results: MailDispatchResult[] = [];
  try {
    for (const msg of messages) {
      const recipient = msg.to && isValidEmail(msg.to) ? msg.to.trim() : 'info@australianpropmoney.org';
      const replyTo = msg.replyTo && isValidEmail(msg.replyTo) ? msg.replyTo.trim() : undefined;
      const subject = sanitizeHeaderValue(msg.subject, 200);

      try {
        const info = await transporter.sendMail({
          from: config.from,
          to: recipient,
          ...(replyTo ? { replyTo } : {}),
          subject,
          html: msg.html,
          text: msg.text,
        });
        results.push({ success: true, messageId: info.messageId });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'SMTP send failed';
        console.error('[Mailer] Failed to send email:', message);
        results.push({ success: false, error: message });
      }
    }
  } finally {
    transporter.close();
  }

  return results;
}

export async function sendMail(options: OutgoingMailOptions): Promise<MailDispatchResult> {
  const [result] = await sendMailBatch([options]);
  return result || { success: false, error: 'Failed to dispatch email' };
}
