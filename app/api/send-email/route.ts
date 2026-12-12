import { NextRequest, NextResponse } from 'next/server';
import {
  escapeHtml,
  isValidEmail,
  sanitizeHeaderValue,
  sendZohoMailBatch,
  SITE_CANONICAL_EMAIL,
  type ZohoMailOptions,
} from '@/lib/zoho-mail';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    const { name, email, phone, subject, message, type, details } = body;

    const rawName = sanitizeHeaderValue(name || 'Customer', 120) || 'Customer';
    const rawEmail = typeof email === 'string' ? email.trim() : '';
    const validReplyEmail = isValidEmail(rawEmail) ? rawEmail : '';
    const rawPhone = sanitizeHeaderValue(phone || 'Not provided', 60);
    const rawSubject = sanitizeHeaderValue(subject || 'Website Inquiry', 160);
    const rawMessage = typeof message === 'string' ? message.slice(0, 5000) : '';
    const submissionType = sanitizeHeaderValue(type || 'contact', 40).toLowerCase();

    const safeName = escapeHtml(rawName);
    const safeEmail = escapeHtml(validReplyEmail || rawEmail || 'Not provided');
    const safePhone = escapeHtml(rawPhone);
    const safeSubject = escapeHtml(rawSubject);
    const safeMessage = escapeHtml(rawMessage);

    const configuredRecipient =
      process.env.NOTIFICATION_EMAIL ||
      process.env.ORDER_EMAIL ||
      process.env.CONTACT_EMAIL ||
      SITE_CANONICAL_EMAIL;
    const siteRecipient = isValidEmail(configuredRecipient)
      ? configuredRecipient.trim()
      : SITE_CANONICAL_EMAIL;

    // Clean, human-readable subject & sender labels (no spam emojis or [ALL CAPS] tags
    // that trigger Zoho Mail's silent "Notifications" tab filtering)
    let emailSubject = `Website Inquiry: ${rawSubject} - ${rawName}`;
    let senderPrefix = `${rawName} (Website Inquiry)`;

    if (submissionType === 'wholesale') {
      const prodTitle = sanitizeHeaderValue(details?.productionTitle || '', 100);
      senderPrefix = `${rawName} - Wholesale Inquiry`;
      emailSubject = prodTitle
        ? `Wholesale Quote Request: ${prodTitle} (${rawName})`
        : `Wholesale Quote Request from ${rawName}`;
    } else if (submissionType === 'order') {
      const orderId = sanitizeHeaderValue(
        details?.orderId || `AMP-${Math.floor(100000 + Math.random() * 900000)}`,
        40
      );
      const orderTotal =
        details?.total !== undefined && Number.isFinite(Number(details.total))
          ? `$${Number(details.total).toFixed(2)} AUD`
          : '';
      senderPrefix = `New Order #${orderId}`;
      emailSubject = `New Order #${orderId}${orderTotal ? ` - ${orderTotal}` : ''} from ${rawName}`;
    } else if (submissionType === 'newsletter') {
      senderPrefix = 'Australian Prop Money Newsletter';
      emailSubject = `New VIP Subscriber: ${validReplyEmail || rawName}`;
    }

    let detailsBody = '';
    let detailsPlainText = '';

    if (submissionType === 'wholesale' && details && typeof details === 'object') {
      const denoms = Array.isArray(details.denominations)
        ? details.denominations.map((d: unknown) => sanitizeHeaderValue(d, 40)).join(', ')
        : 'None Specified';
      const safeProdTitle = escapeHtml(details.productionTitle || 'N/A');
      const safeProdType = escapeHtml(details.productionType || 'N/A');
      const safeShootDate = escapeHtml(details.shootDate || 'N/A');
      const safeVolume = escapeHtml(details.propVolume || 'N/A');
      const safeDenoms = escapeHtml(denoms || 'None Specified');
      const safeDistress = escapeHtml(details.distressing || 'N/A');

      detailsBody = `
        <div style="background-color: #f9f9f9; padding: 20px; border-left: 4px solid #d4af37; margin: 20px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; border-radius: 4px;">
          <h3 style="margin-top: 0; color: #111; font-family: Georgia, serif; font-size: 16px; border-bottom: 1px solid #eee; padding-bottom: 8px;">Creative Production Brief</h3>
          <p style="margin: 6px 0;"><strong>Production Title:</strong> ${safeProdTitle}</p>
          <p style="margin: 6px 0;"><strong>Production Type:</strong> ${safeProdType}</p>
          <p style="margin: 6px 0;"><strong>Estimated Shoot Date:</strong> ${safeShootDate}</p>
          <p style="margin: 6px 0;"><strong>Prop Volume Required:</strong> ${safeVolume}</p>
          <p style="margin: 6px 0;"><strong>Denominations:</strong> ${safeDenoms}</p>
          <p style="margin: 6px 0;"><strong>Distressing / Aging Treatment:</strong> ${safeDistress}</p>
        </div>
      `;

      detailsPlainText = [
        `Production Title: ${details.productionTitle || 'N/A'}`,
        `Production Type: ${details.productionType || 'N/A'}`,
        `Estimated Shoot Date: ${details.shootDate || 'N/A'}`,
        `Prop Volume: ${details.propVolume || 'N/A'}`,
        `Denominations: ${denoms || 'None Specified'}`,
        `Distressing: ${details.distressing || 'N/A'}`,
      ].join('\n');
    } else if (submissionType === 'order' && details && typeof details === 'object') {
      const orderIdSafe = escapeHtml(details.orderId || 'N/A');
      const items = Array.isArray(details.items) ? details.items : [];

      const itemsList =
        items.length > 0
          ? items
              .map((item: any) => {
                const itemOptions: string[] = [];
                if (item.options?.aging)
                  itemOptions.push(`Treatment: ${escapeHtml(item.options.aging)}`);
                if (item.options?.band) itemOptions.push(`Band: ${escapeHtml(item.options.band)}`);
                if (item.options?.customSerial === 'Custom Specified') {
                  itemOptions.push(
                    `Serial: ${escapeHtml(item.options.serialText || 'Specified')}`
                  );
                }
                const optionsStr =
                  itemOptions.length > 0
                    ? `<div style="font-size:11px; color:#666; margin-top:2px;">${itemOptions.join(' | ')}</div>`
                    : '';
                const qty = Math.max(1, Number(item.quantity) || 1);
                const price = Number(item.priceAtTimeOfAdding ?? item.product?.price ?? 0) || 0;
                const prodName = escapeHtml(item.product?.name || 'Replica Note Stack');
                return `
                  <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #eee; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px;">
                      <strong style="color:#000;">${prodName}</strong>
                      ${optionsStr}
                    </td>
                    <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px;">
                      x${qty}
                    </td>
                    <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; font-weight: bold;">
                      $${(price * qty).toFixed(2)} AUD
                    </td>
                  </tr>
                `;
              })
              .join('')
          : '<tr><td colspan="3" style="padding:10px; text-align:center;">No items specified</td></tr>';

      const itemsPlainText =
        items.length > 0
          ? items
              .map((item: any) => {
                const qty = Math.max(1, Number(item.quantity) || 1);
                const price = Number(item.priceAtTimeOfAdding ?? item.product?.price ?? 0) || 0;
                const prodName = sanitizeHeaderValue(item.product?.name || 'Replica Note Stack', 120);
                return `- ${qty}x ${prodName} ($${(price * qty).toFixed(2)} AUD)`;
              })
              .join('\n')
          : '- No items specified';

      const subtotalNum = Number(details.subtotal || 0) || 0;
      const shippingCostNum = Number(details.shippingCost ?? 25) || 0;
      const totalNum = Number(details.total || 0) || 0;
      const shippingLabel =
        details.shippingMethod === 'express'
          ? 'Express Shipping ($60.00)'
          : 'Standard Shipping ($25.00)';
      const safePaymentMethod = escapeHtml(details.paymentMethod || 'N/A');
      const safePaymentInstructions = escapeHtml(
        details.paymentInstructions || 'Settlement instructions pending manual review.'
      );

      const sInfo = details.shippingInfo || {};
      const shipFirst = escapeHtml(sInfo.firstName || '');
      const shipLast = escapeHtml(sInfo.lastName || '');
      const shipEmailRaw = isValidEmail(sInfo.email) ? sInfo.email.trim() : '';
      const shipEmail = escapeHtml(shipEmailRaw || sInfo.email || 'N/A');
      const shipPhone = escapeHtml(sInfo.phone || rawPhone || 'N/A');
      const shipAddr1 = escapeHtml(sInfo.addressLine1 || '');
      const shipAddr2 = escapeHtml(sInfo.addressLine2 || '');
      const shipCity = escapeHtml(sInfo.city || '');
      const shipState = escapeHtml(sInfo.state || '');
      const shipPost = escapeHtml(sInfo.postcode || '');
      const shipProd = escapeHtml(sInfo.productionName || 'Private Production / Not Provided');

      detailsBody = `
        <div style="margin: 20px 0;">
          <h3 style="color: #000; font-family: Georgia, serif; font-size: 16px; border-bottom: 2px solid #d4af37; padding-bottom: 6px; margin-bottom: 12px;">Order Summary (#${orderIdSafe})</h3>
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
            <thead>
              <tr style="background-color: #f5f5f5;">
                <th style="padding: 10px; text-align: left; font-family: sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em;">Prop Description</th>
                <th style="padding: 10px; text-align: center; font-family: sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; width: 15%;">Qty</th>
                <th style="padding: 10px; text-align: right; font-family: sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; width: 25%;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsList}
            </tbody>
          </table>

          <div style="background-color: #fcfcfc; border: 1px solid #eee; padding: 15px; border-radius: 6px; font-family: sans-serif; font-size: 13px; margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
              <span style="color:#555;">Subtotal:</span>
              <strong style="margin-left: auto;">$${subtotalNum.toFixed(2)} AUD</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
              <span style="color:#555;">Shipping (${escapeHtml(shippingLabel)}):</span>
              <strong style="margin-left: auto;">$${shippingCostNum.toFixed(2)} AUD</strong>
            </div>
            <div style="display: flex; justify-content: space-between; border-top: 1px solid #ddd; padding-top: 8px; margin-top: 8px; font-size: 15px;">
              <strong>TOTAL PAYABLE:</strong>
              <strong style="margin-left: auto; color: #d4af37;">$${totalNum.toFixed(2)} AUD</strong>
            </div>
          </div>

          <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #111; margin: 15px 0; font-family: sans-serif; font-size: 13px; border-radius: 4px;">
            <h4 style="margin: 0 0 8px 0; font-family: Georgia, serif; font-size: 13px;">Payment Method: <span style="text-transform: uppercase; color: #d4af37; font-weight: bold;">${safePaymentMethod}</span></h4>
            ${
              details.paymentMethod === 'crypto'
                ? `<pre style="margin: 0; font-family: monospace; white-space: pre-wrap; font-size: 11px; background-color: #fff; padding: 10px; border: 1px solid #ddd; border-radius: 4px; color: #333;">${safePaymentInstructions}</pre>`
                : `<p style="margin: 4px 0; color: #555;">${safePaymentInstructions}</p>`
            }
          </div>

          <div style="background-color: #fafafa; border: 1px solid #eee; padding: 15px; border-radius: 6px; font-family: sans-serif; font-size: 13px; margin-top: 15px;">
            <h4 style="margin: 0 0 8px 0; font-family: Georgia, serif; font-size: 14px; color: #111;">Shipping Specifics &amp; Requisitioner</h4>
            <p style="margin: 4px 0;"><strong>Name:</strong> ${shipFirst} ${shipLast}</p>
            <p style="margin: 4px 0;"><strong>Email:</strong> ${shipEmailRaw ? `<a href="mailto:${escapeHtml(shipEmailRaw)}" style="color: #d4af37; font-weight: bold;">${shipEmail}</a>` : shipEmail}</p>
            <p style="margin: 4px 0;"><strong>Phone:</strong> ${shipPhone}</p>
            <p style="margin: 4px 0;"><strong>Address:</strong> ${shipAddr1}${shipAddr2 ? ', ' + shipAddr2 : ''}</p>
            <p style="margin: 4px 0;"><strong>Suburb/City, State, Postcode:</strong> ${shipCity}, ${shipState} ${shipPost}</p>
            <p style="margin: 4px 0;"><strong>Production/Studio Name:</strong> ${shipProd}</p>
          </div>
        </div>
      `;

      detailsPlainText = [
        `Order ID: #${details.orderId || 'N/A'}`,
        `Payment Method: ${String(details.paymentMethod || 'N/A').toUpperCase()}`,
        `Items:\n${itemsPlainText}`,
        `Subtotal: $${subtotalNum.toFixed(2)} AUD`,
        `Shipping (${shippingLabel}): $${shippingCostNum.toFixed(2)} AUD`,
        `Total Payable: $${totalNum.toFixed(2)} AUD`,
        `Shipping To: ${sInfo.firstName || ''} ${sInfo.lastName || ''}, ${sInfo.addressLine1 || ''}${sInfo.addressLine2 ? ', ' + sInfo.addressLine2 : ''}, ${sInfo.city || ''}, ${sInfo.state || ''} ${sInfo.postcode || ''}`,
        `Phone: ${sInfo.phone || rawPhone}`,
        `Email: ${shipEmailRaw || sInfo.email || 'N/A'}`,
      ].join('\n');
    }

    const reqMethod = details?.requisitionMethod
      ? sanitizeHeaderValue(details.requisitionMethod, 30)
      : '';

    const emailBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e0e0e0; padding: 25px 30px; border-radius: 12px; background-color: #ffffff; color: #111;">
        <div style="border-bottom: 2px solid #d4af37; padding-bottom: 15px; margin-bottom: 20px;">
          <h2 style="color: #000; font-family: Georgia, serif; font-weight: normal; font-size: 22px; margin: 0 0 4px 0;">
            Australian Prop Money
          </h2>
          <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #888; font-family: monospace;">
            Order &amp; Inquiry Desk • ${SITE_CANONICAL_EMAIL}
          </span>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin: 15px 0;">
          <tbody>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; width: 32%; color: #666;"><strong>Sender Name:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;"><strong>${safeName}</strong></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Sender Email:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;">
                ${validReplyEmail ? `<a href="mailto:${escapeHtml(validReplyEmail)}" style="color: #d4af37; text-decoration: none; font-weight: bold;">${safeEmail}</a> <span style="font-size: 11px; color: #888; margin-left: 6px;">(Reply directly to respond)</span>` : safeEmail}
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Phone Number:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Category:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; text-transform: uppercase; font-weight: bold; font-size: 11px; letter-spacing: 0.05em; color: #d4af37;">${escapeHtml(submissionType)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Subject:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111; font-weight: 600;">${safeSubject}</td>
            </tr>
            ${
              reqMethod
                ? `
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Channel:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: ${reqMethod === 'whatsapp' ? '#25D366' : '#d4af37'}; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em;">${escapeHtml(reqMethod)}</td>
            </tr>
            `
                : ''
            }
          </tbody>
        </table>

        ${detailsBody}

        ${
          safeMessage
            ? `
        <div style="font-size: 13px; color: #111; line-height: 1.6; background-color: #fbfbfb; padding: 16px; border-radius: 8px; border: 1px solid #eee; margin-top: 15px;">
          <strong style="color: #000; display: block; margin-bottom: 6px;">Customer Message / Special Instructions:</strong>
          <p style="margin: 0; white-space: pre-wrap; font-size: 13px; color: #333; line-height: 1.6;">${safeMessage}</p>
        </div>`
            : ''
        }

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #888; text-align: center; line-height: 1.6;">
          <p style="margin: 0 0 4px 0;">Routed to <strong>${escapeHtml(siteRecipient)}</strong></p>
          <p style="margin: 0; font-size: 11px; color: #aaa;">Australian Prop Money • Sydney, Australia</p>
        </div>
      </div>
    `;

    const plainTextBody = [
      emailSubject,
      `From: ${rawName} (${validReplyEmail || 'No email'})`,
      `Phone: ${rawPhone}`,
      `Category: ${submissionType}`,
      detailsPlainText ? `\n${detailsPlainText}` : '',
      rawMessage ? `\nMessage:\n${rawMessage}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const messagesToSend: ZohoMailOptions[] = [
      {
        to: siteRecipient,
        replyTo: validReplyEmail ? `"${rawName.replace(/"/g, '')}" <${validReplyEmail}>` : siteRecipient,
        subject: emailSubject,
        html: emailBody,
        text: plainTextBody,
        senderLabel: senderPrefix,
        priority: 'high',
      },
    ];

    // Queue optional customer confirmation receipt over the same SMTP session
    const customerEmail = details?.shippingInfo?.email?.trim();
    if (
      submissionType === 'order' &&
      isValidEmail(customerEmail) &&
      customerEmail.toLowerCase() !== siteRecipient.toLowerCase()
    ) {
      const orderIdSafe = escapeHtml(details.orderId || '');
      const totalFormatted = Number(details.total || 0).toFixed(2);
      const paymentLabel = escapeHtml(String(details.paymentMethod || '').toUpperCase());

      const customerReceiptHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 25px; border-radius: 12px; background-color: #fff; color: #111;">
          <div style="border-bottom: 2px solid #d4af37; padding-bottom: 15px; margin-bottom: 20px;">
            <h2 style="font-family: Georgia, serif; margin: 0; color: #000; font-size: 22px;">Australian Prop Money</h2>
            <span style="font-size: 12px; color: #666;">Order Confirmation • #${orderIdSafe}</span>
          </div>
          <p style="font-size: 14px; line-height: 1.6; color: #333;">
            Hi <strong>${safeName}</strong>,<br/><br/>
            Thank you for ordering with Australian Prop Money! We have received your order requisition <strong>#${orderIdSafe}</strong> for <strong>$${totalFormatted} AUD</strong>.
          </p>
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0; font-size: 13px; border-left: 4px solid #d4af37;">
            <p style="margin: 4px 0;"><strong>Order Reference:</strong> #${orderIdSafe}</p>
            <p style="margin: 4px 0;"><strong>Payment Method:</strong> ${paymentLabel}</p>
            <p style="margin: 4px 0;"><strong>Tracking &amp; Dispatch:</strong> Express Courier tracking number will be emailed as soon as production packaging is sealed.</p>
          </div>
          <p style="font-size: 13px; color: #555; line-height: 1.6;">
            If you have any questions or need custom scene modifications, simply reply directly to this email or contact us at <a href="mailto:${SITE_CANONICAL_EMAIL}" style="color: #d4af37; font-weight: bold;">${SITE_CANONICAL_EMAIL}</a>.
          </p>
          <div style="margin-top: 25px; padding-top: 15px; border-top: 1px solid #eee; font-size: 11px; color: #999; text-align: center;">
            Australian Prop Money • Sydney, NSW Australia • Crimes (Currency) Act Compliant Replica Notes
          </div>
        </div>
      `;

      const customerReceiptText = [
        `Hi ${rawName},`,
        '',
        `Thank you for ordering with Australian Prop Money! We have received your order #${details.orderId || ''} for $${totalFormatted} AUD.`,
        `Payment Method: ${String(details.paymentMethod || '').toUpperCase()}`,
        `Reply directly to this email or contact ${SITE_CANONICAL_EMAIL} if you have any questions.`,
      ].join('\n');

      messagesToSend.push({
        to: customerEmail,
        replyTo: siteRecipient,
        subject: `Order Confirmation #${sanitizeHeaderValue(details.orderId || '', 40)} - Australian Prop Money`,
        html: customerReceiptHtml,
        text: customerReceiptText,
        senderLabel: 'Australian Prop Money Orders',
        priority: 'normal',
      });
    }

    const results = await sendZohoMailBatch(messagesToSend);
    const adminResult = results[0];

    if (!adminResult?.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Unable to dispatch email notification via Zoho Mail at this time.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      simulated: Boolean(adminResult.simulated),
      dispatchedToZoho: !adminResult.simulated,
      messageId: adminResult.messageId,
      message: adminResult.simulated
        ? `Inquiry recorded for ${siteRecipient}. Configure SMTP_PASS in Vercel environment variables for live Zoho Mail delivery.`
        : `Email delivered to ${siteRecipient} via Zoho Mail.`,
    });
  } catch (error: unknown) {
    console.error('Failed to process email dispatch:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'An error occurred while sending your message. Please try again or contact us via WhatsApp.',
      },
      { status: 500 }
    );
  }
}
