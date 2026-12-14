import { NextRequest, NextResponse } from 'next/server';
import {
  escapeHtml,
  getSiteUrl,
  isValidEmail,
  sanitizeHeaderValue,
  sendMail,
} from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    const name = sanitizeHeaderValue(body.name, 120);
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = sanitizeHeaderValue(body.phone || 'Not provided', 60);
    const subjectInput = sanitizeHeaderValue(body.subject || 'General Inquiry', 160);
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 5000) : '';

    if (!name) {
      return NextResponse.json(
        { success: false, error: 'Please provide your name.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!message) {
      return NextResponse.json(
        { success: false, error: 'Please enter a message before submitting.' },
        { status: 400 }
      );
    }

    const siteUrl = getSiteUrl();
    const emailSubject = `Contact Inquiry: ${subjectInput} - ${name}`;

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeSubject = escapeHtml(subjectInput);
    const safeMessage = escapeHtml(message);
    const safeSiteUrl = siteUrl ? escapeHtml(siteUrl) : '';

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e0e0e0; padding: 25px 30px; border-radius: 12px; background-color: #ffffff; color: #111;">
        <div style="border-bottom: 2px solid #d4af37; padding-bottom: 15px; margin-bottom: 20px;">
          <h2 style="color: #000; font-family: Georgia, serif; font-weight: normal; font-size: 22px; margin: 0 0 4px 0;">
            Australian Prop Money — Contact Form
          </h2>
          <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #888; font-family: monospace;">
            Website Contact Desk${safeSiteUrl ? ` • ${safeSiteUrl}` : ''}
          </span>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin: 15px 0;">
          <tbody>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; width: 32%; color: #666;"><strong>Name:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;"><strong>${safeName}</strong></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Email:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;">
                <a href="mailto:${safeEmail}" style="color: #d4af37; font-weight: bold; text-decoration: none;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Phone:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Subject:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111; font-weight: 600;">${safeSubject}</td>
            </tr>
          </tbody>
        </table>

        <div style="font-size: 13px; color: #111; line-height: 1.6; background-color: #fbfbfb; padding: 16px; border-radius: 8px; border: 1px solid #eee; margin-top: 15px;">
          <strong style="color: #000; display: block; margin-bottom: 6px;">Message:</strong>
          <p style="margin: 0; white-space: pre-wrap; font-size: 13px; color: #333; line-height: 1.6;">${safeMessage}</p>
        </div>

        <div style="margin-top: 25px; padding-top: 15px; border-top: 1px solid #eee; font-size: 11px; color: #888; text-align: center;">
          <p style="margin: 0; color: #999;">Australian Prop Money${safeSiteUrl ? ` • ${safeSiteUrl}` : ''}</p>
        </div>
      </div>
    `;

    const text = [
      emailSubject,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      siteUrl ? `Site: ${siteUrl}` : '',
      '',
      'Message:',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const result = await sendMail({
      to: 'info@australianpropmoney.org',
      replyTo: email,
      subject: emailSubject,
      html,
      text,
    });

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Unable to send your inquiry right now. Please try again or contact us via WhatsApp.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      messageId: result.messageId,
      message: 'Your message has been sent successfully.',
    });
  } catch (error: unknown) {
    console.error('[API Contact] Unexpected error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'An error occurred while sending your message. Please try again.',
      },
      { status: 500 }
    );
  }
}
