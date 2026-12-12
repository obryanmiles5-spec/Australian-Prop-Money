import { NextResponse } from 'next/server';
import {
  escapeHtml,
  isValidEmail,
  sanitizeHeaderValue,
  sendZohoMail,
  SITE_CANONICAL_EMAIL,
} from '@/lib/zoho-mail';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const orderData = await request.json();
    if (!orderData || typeof orderData !== 'object') {
      return NextResponse.json({ error: 'Invalid order payload' }, { status: 400 });
    }

    const orderId = sanitizeHeaderValue(
      orderData.orderId || `AMP-${Math.floor(100000 + Math.random() * 900000)}`,
      40
    );
    const total = sanitizeHeaderValue(orderData.totalAmount || orderData.total || '0.00', 30);
    const customerName = sanitizeHeaderValue(
      orderData.customerName || orderData.name || 'Valued Customer',
      120
    );
    const rawCustomerEmail = String(orderData.customerEmail || orderData.email || '').trim();
    const validEmail = isValidEmail(rawCustomerEmail) ? rawCustomerEmail : '';
    const customerPhone = sanitizeHeaderValue(
      orderData.phone || orderData.customerPhone || 'Not provided',
      60
    );
    const shippingTier =
      orderData.shippingMethod === 'express'
        ? 'Express Shipping ($60.00 AUD)'
        : 'Standard Shipping ($25.00 AUD)';
    const paymentMethod = sanitizeHeaderValue(orderData.paymentMethod || 'Bank Transfer', 40).toUpperCase();

    const safeOrderId = escapeHtml(orderId);
    const safeTotal = escapeHtml(total);
    const safeCustomerName = escapeHtml(customerName);
    const safeCustomerEmail = escapeHtml(validEmail || rawCustomerEmail || 'N/A');
    const safeCustomerPhone = escapeHtml(customerPhone);
    const safeShippingTier = escapeHtml(shippingTier);
    const safePaymentMethod = escapeHtml(paymentMethod);

    const items = Array.isArray(orderData.items) ? orderData.items : [];
    let itemsHtml = '';
    let itemsPlainText = '';

    if (items.length > 0) {
      itemsHtml = items
        .map((item: any) => {
          const qty = Math.max(1, Number(item.quantity) || 1);
          const itemPrice = Number(item.priceAtTimeOfAdding ?? item.product?.price ?? 0) || 0;
          const sub = (itemPrice * qty).toFixed(2);
          const prodName = escapeHtml(item.product?.name || 'Replica Note Stack');
          return `
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eee; font-family: sans-serif; font-size: 13px;">
              <strong>${prodName}</strong>
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center; font-family: sans-serif; font-size: 13px;">
              x${qty}
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right; font-family: sans-serif; font-size: 13px; font-weight: bold;">
              $${sub} AUD
            </td>
          </tr>
        `;
        })
        .join('');

      itemsPlainText = items
        .map((item: any) => {
          const qty = Math.max(1, Number(item.quantity) || 1);
          const itemPrice = Number(item.priceAtTimeOfAdding ?? item.product?.price ?? 0) || 0;
          const prodName = sanitizeHeaderValue(item.product?.name || 'Replica Note Stack', 120);
          return `- ${qty}x ${prodName} ($${(itemPrice * qty).toFixed(2)} AUD)`;
        })
        .join('\n');
    } else {
      itemsHtml =
        '<tr><td colspan="3" style="padding: 10px; text-align: center;">Items details logged in system</td></tr>';
      itemsPlainText = '- Items details logged in system';
    }

    const emailSubject = `New Order #${orderId} - $${total} AUD from ${customerName}`;

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e0e0e0; padding: 25px 30px; border-radius: 12px; background-color: #ffffff; color: #111;">
        
        <div style="border-bottom: 2px solid #d4af37; padding-bottom: 15px; margin-bottom: 20px;">
          <h2 style="color: #000; font-family: Georgia, serif; font-weight: normal; font-size: 22px; margin: 0 0 4px 0;">
            Australian Prop Money — New Order
          </h2>
          <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #888; font-family: monospace;">
            Official Order Desk • ${SITE_CANONICAL_EMAIL}
          </span>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin: 15px 0;">
          <tbody>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; width: 32%; color: #666;"><strong>Order ID:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;"><strong>#${safeOrderId}</strong></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Customer Name:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;"><strong>${safeCustomerName}</strong></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Customer Email:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;">
                ${validEmail ? `<a href="mailto:${escapeHtml(validEmail)}" style="color: #d4af37; font-weight: bold; text-decoration: none;">${safeCustomerEmail}</a>` : safeCustomerEmail}
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Customer Phone:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111;">${safeCustomerPhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Shipping Tier:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111; font-weight: bold;">${safeShippingTier}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Payment Channel:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #d4af37; font-weight: bold; text-transform: uppercase;">${safePaymentMethod}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Total Payable:</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; color: #111; font-size: 16px; font-weight: bold; font-family: monospace;">$${safeTotal} AUD</td>
            </tr>
          </tbody>
        </table>

        <div style="margin: 20px 0;">
          <h3 style="color: #000; font-family: Georgia, serif; font-size: 15px; border-bottom: 2px solid #d4af37; padding-bottom: 6px; margin-bottom: 12px;">
            Itemized Prop Stacks
          </h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
            <thead>
              <tr style="background-color: #f5f5f5;">
                <th style="padding: 8px 10px; text-align: left; font-size: 11px; text-transform: uppercase;">Prop Stack</th>
                <th style="padding: 8px 10px; text-align: center; font-size: 11px; text-transform: uppercase; width: 15%;">Qty</th>
                <th style="padding: 8px 10px; text-align: right; font-size: 11px; text-transform: uppercase; width: 25%;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
        </div>

        <div style="margin-top: 25px; padding-top: 15px; border-top: 1px solid #eee; font-size: 11px; color: #888; text-align: center;">
          <p style="margin: 0 0 4px 0;">Dispatched to Zoho Mail at <strong>${SITE_CANONICAL_EMAIL}</strong>.</p>
          <p style="margin: 0; color: #aaa;">Australian Prop Money • Sydney, Australia</p>
        </div>

      </div>
    `;

    const emailText = [
      emailSubject,
      `Order ID: #${orderId}`,
      `Customer: ${customerName}`,
      `Email: ${validEmail || 'N/A'}`,
      `Phone: ${customerPhone}`,
      `Shipping: ${shippingTier}`,
      `Payment: ${paymentMethod}`,
      `Total: $${total} AUD`,
      `Items:\n${itemsPlainText}`,
    ].join('\n');

    const zohoResult = await sendZohoMail({
      subject: emailSubject,
      html: emailHtml,
      text: emailText,
      replyTo: validEmail ? `"${customerName.replace(/"/g, '')}" <${validEmail}>` : SITE_CANONICAL_EMAIL,
      senderLabel: `New Order #${orderId}`,
      priority: 'high',
    });

    if (!zohoResult.success) {
      return NextResponse.json(
        { success: false, error: 'Failed to deliver order notification to Zoho Mail.' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      orderId,
      dispatchedToZoho: !zohoResult.simulated,
      simulated: Boolean(zohoResult.simulated),
    });
  } catch (error: unknown) {
    console.error('Failed to process Zoho order notification:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing the order notification.' },
      { status: 500 }
    );
  }
}
