'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { 
  ArrowRight, ShieldCheck, CheckCircle2, Copy, 
  Send, HelpCircle, ChevronLeft,
  X, Mail, Phone
} from 'lucide-react';
import { SiWhatsapp } from '@icons-pack/react-simple-icons';
import { useCart, ShippingInfo } from '@/context/CartContext';
import { cleanWhatsAppNumber } from '@/lib/utils';


export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    subtotal,
    shippingMethod,
    setShippingMethod,
    shippingCost,
    total,
    paymentMethod,
    setPaymentMethod,
    submitOrder,
    isOrderSimulated,
    simulatedOrderDetails,
    resetOrderSimulation
  } = useCart();

  const [form, setForm] = useState<ShippingInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postcode: '',
    productionName: '',
    specialNotes: ''
  });

  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [copiedState, setCopiedState] = useState<string | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showGatewaySelector, setShowGatewaySelector] = useState(false);

  // Determine current minimum limit depending on payment method
  const currentMinLimit = paymentMethod === 'crypto' ? 50.00 : 150.00;
  const isMinOrderMet = subtotal >= currentMinLimit;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedState(label);
    setTimeout(() => setCopiedState(null), 2000);
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors([]);

    if (cart.length === 0) {
      setFormErrors(['Your shopping cart is empty. Please add replica props first.']);
      return;
    }

    if (!isMinOrderMet) {
      setFormErrors([`Minimum order value of $${currentMinLimit.toFixed(2)} AUD is required for ${paymentMethod === 'crypto' ? 'cryptocurrency' : 'standard'} checkout.`]);
      return;
    }

    if (!termsAccepted) {
      setFormErrors(['You must accept the terms, conditions, and legal guidelines to purchase replica prop currency.']);
      return;
    }

    const errors = [];
    if (!form.firstName.trim()) errors.push('Billing First Name is required');
    if (!form.lastName.trim()) errors.push('Billing Last Name is required');
    if (!form.email.trim()) errors.push('Billing Email Address is required');
    if (!form.phone.trim()) errors.push('Billing Phone Number is required');
    if (!form.addressLine1.trim()) errors.push('Street Address Line 1 is required');
    if (!form.city.trim()) errors.push('Suburb / Town is required');
    if (!form.state.trim()) errors.push('State code is required');
    if (!form.postcode.trim()) errors.push('Postcode is required');

    if (errors.length > 0) {
      setFormErrors(errors);
      // Scroll to error list
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Instead of immediately submitting, show the Gateway Selector Modal!
    setShowGatewaySelector(true);
  };

  const handleConfirmSubmit = async (method: 'email' | 'whatsapp') => {
    setShowGatewaySelector(false);
    setIsSubmitting(true);
    setFormErrors([]);

    try {
      const result = await submitOrder(form, method);
      if (!result.success) {
        setFormErrors([result.error || 'Failed to dispatch order requisition.']);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        if (method === 'whatsapp' && result.details) {
          // Automatically try to open WhatsApp in a new tab
          const waText = generateWhatsAppMessage(result.details);
          const waNum = cleanWhatsAppNumber('61480802872');
          const waUrl = `https://wa.me/${waNum}?text=${waText}`;
          window.open(waUrl, '_blank', 'noopener,noreferrer');
        }
      }
    } catch (err: any) {
      setFormErrors([err.message || 'An error occurred during order dispatch.']);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // GENERATE WHATSAPP MESSAGE FORMATTING
  const generateWhatsAppMessage = (customDetails?: any) => {
    const details = customDetails || simulatedOrderDetails;
    if (!details) return '';
    
    let itemsStr = details.items.map((item: any) => {
      let optionsList = [];
      if (item.options?.packageName) {
        optionsList.push(
          `Package: ${item.options.packageName}${item.options.packageValue ? ` (${item.options.packageValue})` : ''}`
        );
      }
      const optionsStr = optionsList.length > 0 ? ` [${optionsList.join(', ')}]` : '';
      const itemPrice = item.priceAtTimeOfAdding ?? item.product?.price ?? 0;
      return `- ${item.quantity}x ${item.product.name}${optionsStr} (@ $${itemPrice.toFixed(2)} = $${(itemPrice * item.quantity).toFixed(2)})`;
    }).join('\n');

    const address = `${details.shippingInfo.firstName} ${details.shippingInfo.lastName}
${details.shippingInfo.addressLine1}${details.shippingInfo.addressLine2 ? ', ' + details.shippingInfo.addressLine2 : ''}
${details.shippingInfo.city}, ${details.shippingInfo.state} ${details.shippingInfo.postcode}`;

    const text = `🇦🇺 *AUSTRALIAN PROP MONEY — NEW INVOICE*
---------------------------------------
*Order ID:* ${details.orderId}
*Date:* ${details.orderDate}
*Payment Method:* ${details.paymentMethod.toUpperCase()}

*INVENTORY ITEMS:*
${itemsStr}

---------------------------------------
*Subtotal:* $${details.subtotal.toFixed(2)} AUD
*Shipping (${details.shippingMethod === 'express' ? 'Express Shipping ($60.00)' : 'Standard Shipping ($25.00)'}):* $${details.shippingCost.toFixed(2)} AUD
*TOTAL PAYABLE:* $${details.total.toFixed(2)} AUD

*SHIPPING ADDRESS:*
${address}
*Phone:* ${details.shippingInfo.phone}
*Email:* ${details.shippingInfo.email}
${details.shippingInfo.productionName ? `*Production:* ${details.shippingInfo.productionName}\n` : ''}${details.shippingInfo.specialNotes ? `*Special Notes:* ${details.shippingInfo.specialNotes}\n` : ''}
---------------------------------------
_This is an offline order. I am contacting to verify bank transfer / cryptographic payment status and request immediate dispatch._`;

    return encodeURIComponent(text);
  };

  // GENERATE EMAIL MESSAGE FORMATTING
  const generateEmailSubject = () => {
    if (!simulatedOrderDetails) return 'New Prop Money Order';
    return `Prop Money Order ${simulatedOrderDetails.orderId}`;
  };

  const generateEmailBody = () => {
    if (!simulatedOrderDetails) return '';
    const details = simulatedOrderDetails;
    
    let itemsStr = details.items.map((item: any) => {
      let optionsList = [];
      if (item.options?.packageName) {
        optionsList.push(
          `Package: ${item.options.packageName}${item.options.packageValue ? ` (${item.options.packageValue})` : ''}`
        );
      }
      const optionsStr = optionsList.length > 0 ? ` [${optionsList.join(', ')}]` : '';
      const itemPrice = item.priceAtTimeOfAdding ?? item.product?.price ?? 0;
      return `- ${item.quantity}x ${item.product.name}${optionsStr} (@ $${itemPrice.toFixed(2)} = $${(itemPrice * item.quantity).toFixed(2)})`;
    }).join('\n');

    const address = `${details.shippingInfo.firstName} ${details.shippingInfo.lastName}, ${details.shippingInfo.addressLine1}, ${details.shippingInfo.city}, ${details.shippingInfo.state} ${details.shippingInfo.postcode}`;

    return `Australian Prop Money Order Details

Order ID: ${details.orderId}
Date: ${details.orderDate}
Payment Method: ${details.paymentMethod.toUpperCase()}

INVENTORY ITEMS:
${itemsStr}

Subtotal: $${details.subtotal.toFixed(2)} AUD
Shipping (${details.shippingMethod === 'express' ? 'Express Shipping ($60.00)' : 'Standard Shipping ($25.00)'}): $${details.shippingCost.toFixed(2)} AUD
TOTAL PAYABLE: $${details.total.toFixed(2)} AUD

SHIPPING ADDRESS:
Name: ${details.shippingInfo.firstName} ${details.shippingInfo.lastName}
Address: ${address}
Phone: ${details.shippingInfo.phone}
Email: ${details.shippingInfo.email}
Production Studio: ${details.shippingInfo.productionName || 'None'}
Special Instructions: ${details.specialNotes || 'None'}

Please confirm receipt of this order and reply with tracking details once transfer is cleared.`;
  };

  // STAGE 1: SUCCESS CONFIRMATION RECEIPT
  if (isOrderSimulated && simulatedOrderDetails && cart.length === 0) {
    const details = simulatedOrderDetails;
    const isCrypto = details.paymentMethod === 'crypto';
    
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-10 animate-fade-in" id="checkout-receipt-panel">
        
        {/* Success Banner */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-scale-in" />
          <h1 className="font-serif text-2xl md:text-3xl font-light text-emerald-950">Thank You, Order Received!</h1>
          <p className="text-xs text-emerald-700 max-w-lg mx-auto">
            Your RBA-compliant film prop requisition has been logged. To complete dispatch, please make an offline transfer using the instructions below.
          </p>
        </div>

        {/* Invoice Summary grid */}
        <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs text-gray-500">
          <div>
            <span className="block uppercase font-bold tracking-wider text-[9px] text-gray-400">Order ID</span>
            <span className="font-mono font-bold text-black text-sm block mt-1">{details.orderId}</span>
          </div>
          <div>
            <span className="block uppercase font-bold tracking-wider text-[9px] text-gray-400">Date Logged</span>
            <span className="font-bold text-black text-sm block mt-1">{details.orderDate}</span>
          </div>
          <div>
            <span className="block uppercase font-bold tracking-wider text-[9px] text-gray-400">Total Due</span>
            <span className="font-mono font-bold text-gold-dark text-sm block mt-1">${details.total.toFixed(2)} AUD</span>
          </div>
          <div>
            <span className="block uppercase font-bold tracking-wider text-[9px] text-gray-400">Payment Channel</span>
            <span className="font-bold text-black text-sm capitalize block mt-1">
              {details.paymentMethod === 'bank' ? 'Bank Transfer (EFT)' : details.paymentMethod === 'payid' ? 'PayID Instant' : 'Crypto Address (USDT/BTC)'}
            </span>
          </div>
        </div>

        {/* Dynamic Payment Action Details */}
        <div className="bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 space-y-6">
          <h2 className="font-serif text-lg font-bold text-black border-b pb-3 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gold-dark" />
            Payment Settlement Guidelines
          </h2>

          <div className="text-xs leading-relaxed text-gray-600 space-y-4">
            <p>
              Please settle the amount of <strong className="text-black font-mono font-bold">${details.total.toFixed(2)} AUD</strong> using the parameters specified below. Ensure you enter the Reference code precisely to clear automatic matching.
            </p>

            {/* Render exact details */}
            {details.paymentMethod === 'bank' && (
              <div className="bg-gray-50 p-5 rounded-2xl space-y-3 font-mono text-[11px] border text-center">
                <p className="text-gray-600 font-sans">
                  We have received your order. An administrator will email you the bank transfer details shortly.
                </p>
                <div className="flex justify-between text-gold-dark mt-4 border-t pt-3 border-gray-100">
                  <span>REQUIRED REFERENCE:</span>
                  <div className="flex gap-1.5 items-center font-bold">
                    <span>{details.orderId}</span>
                    <button onClick={() => handleCopy(details.orderId, 'Ref')} className="text-black hover:underline p-0.5">
                      {copiedState === 'Ref' ? 'Copied' : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {details.paymentMethod === 'payid' && (
              <div className="bg-gray-50 p-5 rounded-2xl space-y-3 font-mono text-[11px] border text-center">
                <p className="text-gray-600 font-sans">
                  We have received your order. An administrator will email you the PayID details shortly.
                </p>
                <div className="flex justify-between text-gold-dark mt-4 border-t pt-3 border-gray-100">
                  <span>REQUIRED REFERENCE:</span>
                  <div className="flex gap-1.5 items-center font-bold">
                    <span>{details.orderId}</span>
                    <button onClick={() => handleCopy(details.orderId, 'Ref')} className="text-black hover:underline p-0.5">
                      {copiedState === 'Ref' ? 'Copied' : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {isCrypto && (
              <div className="bg-gray-50 p-5 rounded-2xl space-y-3 font-mono text-[10px] border leading-normal">
                <p className="text-emerald-700 bg-emerald-50 p-2.5 rounded mb-2 leading-relaxed">
                  💡 <strong>Cryptocurrency Match:</strong> Standard BTC value has been converted to USD based on the standard parity rate (1.50).
                </p>
                <div className="flex justify-between border-b pb-1.5 border-gray-100 text-[11px]">
                  <span className="text-gray-400">Required USD Value:</span>
                  <span className="text-emerald-600 font-bold font-sans">${(details.total / 1.5).toFixed(2)} USD</span>
                </div>
                <div className="space-y-1.5 border-b pb-2 border-gray-100">
                  <span className="text-gray-400 block font-bold uppercase tracking-wider text-[8px]">USDT (TRC20) Wallet Address</span>
                  <div className="flex gap-2 items-center bg-white p-2 rounded border justify-between">
                    <span className="text-black font-semibold select-all break-all">TPKN5X472PTe6NrjwjD1GYhqqxZcmR1c4g</span>
                    <button onClick={() => handleCopy('TPKN5X472PTe6NrjwjD1GYhqqxZcmR1c4g', 'USDT')} className="text-gold hover:underline p-1 shrink-0 bg-gray-50 rounded">
                      {copiedState === 'USDT' ? 'Copied' : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5 border-b pb-2 border-gray-100 mt-2">
                  <span className="text-gray-400 block font-bold uppercase tracking-wider text-[8px]">Bitcoin (BTC) Wallet Address</span>
                  <div className="flex gap-2 items-center bg-white p-2 rounded border justify-between">
                    <span className="text-black font-semibold select-all break-all">bc1qz0u5ctpj9v2fnn9mj5dlfsma9f533jjse9sxpa</span>
                    <button onClick={() => handleCopy('bc1qz0u5ctpj9v2fnn9mj5dlfsma9f533jjse9sxpa', 'BTC')} className="text-gold hover:underline p-1 shrink-0 bg-gray-50 rounded">
                      {copiedState === 'BTC' ? 'Copied' : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between text-gold-dark text-[11px] pt-1">
                  <span>REQUIRED MEMO / REFERENCE:</span>
                  <div className="flex gap-1.5 items-center font-bold">
                    <span>{details.orderId}</span>
                    <button onClick={() => handleCopy(details.orderId, 'Ref')} className="text-black hover:underline p-0.5">
                      {copiedState === 'Ref' ? 'Copied' : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="p-3 bg-yellow-50 border border-yellow-100 text-yellow-800 rounded-lg text-[11px] leading-relaxed">
              📦 <strong>Discrete Packing Clause:</strong> Dispatch occurs immediately upon confirmation of funds clearing. Orders are shipped in unlabeled, triple-reinforced cardboard boxes with absolutely no outer text referring to replica props or prop money. Deliveries are 100% discrete.
            </div>

          </div>
        </div>

        {/* WHATSAPP & EMAIL CHECKOUT CTA BUTTONS (MANDATORY FOR DISPATCH SPEED) */}
        <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-4">
          <h3 className="font-serif text-md font-bold text-black">
            Accelerate Requisition Verification
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Since prop orders are handled off-grid, we strongly recommend sending a copy of your transaction receipt and order summary directly to our sales coordinator. Click one of the buttons below to instantly draft your verification report:
          </p>

          <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"}>
            
            {/* WhatsApp verification checkout */}
            {true && (
              <a
                href={`https://wa.me/${cleanWhatsAppNumber('61480802872')}?text=${generateWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba59] text-white py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 text-center focus:outline-none"
                id="btn-checkout-whatsapp"
              >
                <SiWhatsapp title="" aria-hidden="true" color="currentColor" size={16} />
                Notify Coordinator via WhatsApp
              </a>
            )}

            {/* Email verification checkout */}
            <a
              href={`mailto:info@australianpropmoney.org?subject=${encodeURIComponent(generateEmailSubject())}&body=${encodeURIComponent(generateEmailBody())}`}
              className="bg-black hover:bg-gold text-white hover:text-black py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 text-center"
              id="btn-checkout-email"
            >
              <Send className="w-4 h-4" />
              Submit Invoice via Email
            </a>

            {/* Direct Phone Call Support */}
            <a
              href="tel:+61480802872"
              className="bg-gray-100 hover:bg-gray-200 text-black py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 text-center col-span-1 sm:col-span-2 border border-gray-200"
              id="btn-checkout-direct-call"
            >
              <Phone className="w-4 h-4 text-gold" />
              Direct Studio Coordinator Call (+61 480 802 872)
            </a>

          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => {
                resetOrderSimulation();
                router.push('/shop');
              }}
              className="text-xs text-gray-400 hover:text-black hover:underline"
              id="btn-checkout-return-shop"
            >
              Or click here to return to inventory catalog
            </button>
          </div>
        </div>

      </div>
    );
  }

  // STAGE 2: FORM INPUT LAYOUT
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in" id="checkout-main-container">
      
      {/* Choice Modal overlay */}
      {showGatewaySelector && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6" id="gateway-choice-modal">
          {/* Backdrop */}
          <div 
            onClick={() => setShowGatewaySelector(false)}
            className="fixed inset-0 bg-black/70 transition-opacity backdrop-blur-xs"
          />

          {/* Modal Content */}
          <div className="relative bg-white rounded-3xl overflow-hidden max-w-md w-full shadow-2xl border border-gray-100 p-6 sm:p-8 space-y-6 animate-scale-in text-center z-10">
            {/* Close Button */}
            <button
              onClick={() => setShowGatewaySelector(false)}
              className="absolute top-4 right-4 bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-black p-1.5 rounded-full transition-colors focus:outline-none"
              aria-label="Close Gateway Selector"
              id="btn-gateway-close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2">
              <div className="mx-auto w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 mb-2">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-black">Requisition Submission</h2>
              <p className="text-xs text-gray-500 leading-relaxed px-2">
                Choose how you would like to transmit your offline replica currency requisition to our production coordinator.
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              {/* Option 1: Email Dispatch */}
              <button
                type="button"
                onClick={() => handleConfirmSubmit('email')}
                className="w-full p-4 border border-gray-100 rounded-2xl flex items-start gap-3.5 transition-all duration-200 text-left hover:bg-zinc-50 hover:border-black hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-black cursor-pointer"
                id="btn-choose-email"
              >
                <span className="bg-amber-100/50 text-amber-600 rounded-xl p-2.5 shrink-0 inline-flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </span>
                <span className="space-y-0.5 block">
                  <span className="block font-bold text-xs sm:text-sm text-black">Secure Email Dispatch</span>
                  <span className="block text-[10px] sm:text-xs text-gray-400 font-light leading-relaxed">
                    Sends invoice directly to our dispatch desk via Zoho SMTP server for automated tracking. (Recommended)
                  </span>
                </span>
              </button>

              {/* Option 2: WhatsApp Dispatch */}
              <button
                type="button"
                onClick={() => handleConfirmSubmit('whatsapp')}
                className="w-full p-4 border border-gray-100 rounded-2xl flex items-start gap-3.5 transition-all duration-200 text-left hover:bg-emerald-50/10 hover:border-[#25D366] hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#25D366] cursor-pointer"
                id="btn-choose-whatsapp"
              >
                <span className="bg-emerald-100/50 text-[#25D366] rounded-xl p-2.5 shrink-0 inline-flex items-center justify-center">
                  <SiWhatsapp title="" aria-hidden="true" color="currentColor" size={20} />
                </span>
                <span className="space-y-0.5 block">
                  <span className="block font-bold text-xs sm:text-sm text-black">WhatsApp Live Coordinator</span>
                  <span className="block text-[10px] sm:text-xs text-gray-400 font-light leading-relaxed">
                    Pre-fills and formats your complete invoice order details directly into WhatsApp to start a direct secure chat.
                  </span>
                </span>
              </button>
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setShowGatewaySelector(false)}
                className="text-xs text-gray-400 hover:text-black hover:underline focus:outline-none cursor-pointer"
                id="btn-cancel-gateway"
              >
                Cancel and Review Information
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="space-y-2 border-b pb-5">
        <Link href="/shop" className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-gray-400 hover:text-black mb-2 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Back to Bag
        </Link>
        <h1 className="font-serif font-light text-3xl md:text-4xl text-black tracking-tight">Requisition Checkout</h1>
        <p className="text-xs text-gray-500">Provide discrete shipping details and finalize your prop orders.</p>
      </div>

      {formErrors.length > 0 && (
        <div className="bg-red-50 text-red-700 p-4 rounded-2xl text-xs space-y-1.5 max-w-4xl border border-red-100" id="checkout-error-panel">
          <p className="font-bold uppercase tracking-wider text-red-800">⚠️ Please correct the following checkout issues:</p>
          {formErrors.map((err, idx) => <p key={idx}>• {err}</p>)}
        </div>
      )}

      {/* Main Form content wrapper */}
      <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="checkout-form-container">
        
        {/* Left Column: Billing/Shipping form inputs (Grid-Span 7) */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-serif text-xl font-bold text-black pb-2 border-b border-gray-100">Billing & Shipping Details</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">First Name *</label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleInputChange}
                className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black font-sans"
                required
                placeholder="Sarah"
                id="billing-firstName"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleInputChange}
                className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black font-sans"
                required
                placeholder="Garrity"
                id="billing-lastName"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">Production Agency / Creative Studio (Optional)</label>
            <input
              type="text"
              name="productionName"
              value={form.productionName}
              onChange={handleInputChange}
              className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black"
              placeholder="Crimson Horizon Films Ltd"
              id="billing-productionName"
            />
          </div>

          <div className="text-xs">
            <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">Country / Region</label>
            <input
              type="text"
              value="Australia (Fixed Dispatch Limits)"
              disabled
              className="w-full bg-gray-50 border border-gray-100 p-3 rounded-xl text-base sm:text-xs text-gray-500 font-semibold font-sans cursor-not-allowed"
              id="billing-country"
            />
          </div>

          <div className="space-y-3 text-xs">
            <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">Street Address *</label>
            <input
              type="text"
              name="addressLine1"
              value={form.addressLine1}
              onChange={handleInputChange}
              placeholder="House number and street name"
              className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black"
              required
              id="billing-addressLine1"
            />
            <input
              type="text"
              name="addressLine2"
              value={form.addressLine2}
              onChange={handleInputChange}
              placeholder="Apartment, suite, unit, production floor, etc. (Optional)"
              className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black"
              id="billing-addressLine2"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">Suburb / City *</label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleInputChange}
                className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black"
                required
                placeholder="Sydney"
                id="billing-city"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">State *</label>
              <input
                type="text"
                name="state"
                value={form.state}
                onChange={handleInputChange}
                placeholder="NSW"
                className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black"
                required
                id="billing-state"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">Postcode *</label>
              <input
                type="text"
                name="postcode"
                value={form.postcode}
                onChange={handleInputChange}
                placeholder="2000"
                className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black"
                required
                id="billing-postcode"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleInputChange}
                placeholder="e.g. 0400 123 456"
                className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black font-mono"
                required
                id="billing-phone"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">Email Address *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleInputChange}
                placeholder="sarah@crimsonfilms.com"
                className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black font-sans"
                required
                id="billing-email"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="text-[10px] uppercase font-bold text-gray-600 block mb-1">Special Order Notes (Optional)</label>
            <textarea
              name="specialNotes"
              value={form.specialNotes}
              onChange={handleInputChange}
              rows={3}
              placeholder="Add specific instructions for courier, e.g. 'Leave with prop office', 'Incorporate heavily weathered edges if possible'..."
              className="w-full bg-white border border-gray-200 p-3 rounded-xl focus:outline-gold focus:ring-0 text-base sm:text-xs text-black leading-relaxed"
              id="billing-notes"
            />
          </div>

        </div>

        {/* Right Column: Order Review, Coupon Form & Payments (Grid-Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-6">
            <h2 className="font-serif text-lg font-bold text-black border-b pb-3">Your Order Review</h2>
            
            {/* Basket list itemized with option summaries */}
            <div className="space-y-4 divide-y divide-gray-200 max-h-[250px] overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex gap-3 text-xs justify-between items-start">
                  <div className="flex gap-3 items-start min-w-0">
                    <div className="relative w-12 h-12 aspect-square bg-white rounded border border-gray-200 overflow-hidden shrink-0">
                      {item.product.image ? (
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          sizes="48px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-center w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono text-[8px] text-zinc-500">
                          PROP
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="font-serif font-bold text-black block">{item.product.name} (x{item.quantity})</span>
                      
                      {item.options?.packageName && (
                        <div className="text-[9px] text-gray-400 mt-0.5 space-y-0.5 font-sans leading-tight">
                          <p className="text-gray-700 font-medium">
                            • Package: {item.options.packageName}{item.options.packageValue ? ` (${item.options.packageValue})` : ''}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="font-semibold text-black font-mono shrink-0">${((item.priceAtTimeOfAdding ?? item.product?.price ?? 0) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Shipping Method Selector */}
            <div className="space-y-3 border-t border-gray-200 pt-4">
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block">
                Select Shipping Method *
              </label>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShippingMethod('standard')}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                    shippingMethod === 'standard'
                      ? 'border-black bg-white shadow-xs ring-1 ring-black'
                      : 'border-gray-200 bg-white/70 hover:border-gray-300'
                  }`}
                  id="shipping-option-standard"
                >
                  <span className="space-y-0.5 block">
                    <span className="font-bold text-xs text-black block">Standard Shipping</span>
                    <span className="text-[10px] text-gray-400 block">3-5 business days delivery across Australia</span>
                  </span>
                  <span className="font-mono font-bold text-sm text-black shrink-0">$25.00 AUD</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingMethod('express')}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                    shippingMethod === 'express'
                      ? 'border-black bg-white shadow-xs ring-1 ring-black'
                      : 'border-gray-200 bg-white/70 hover:border-gray-300'
                  }`}
                  id="shipping-option-express"
                >
                  <span className="space-y-0.5 block">
                    <span className="font-bold text-xs text-black block">Express Shipping</span>
                    <span className="text-[10px] text-gray-400 block">1-2 business days priority express dispatch</span>
                  </span>
                  <span className="font-mono font-bold text-sm text-black shrink-0">$60.00 AUD</span>
                </button>
              </div>
            </div>

            {/* Subtotal list */}
            <div className="space-y-2 border-t border-gray-200 pt-4 text-xs font-sans">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="text-black font-semibold font-mono">${subtotal.toFixed(2)} AUD</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>{shippingMethod === 'express' ? 'Express Shipping' : 'Standard Shipping'}</span>
                <span className="text-black font-semibold font-mono">${shippingCost.toFixed(2)} AUD</span>
              </div>
              <div className="flex justify-between text-sm text-black border-t border-gray-200 pt-3 mt-1 font-bold">
                <span>Total Payable (AUD)</span>
                <span className="text-gold-dark text-base font-mono">${total.toFixed(2)} AUD</span>
              </div>
            </div>
          </div>

          {/* Secure Offline Gateway selectors */}
          <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-4">
            <h2 className="font-serif text-lg font-bold text-black border-b pb-3">Select Settlement Channel</h2>
            
            <div className="space-y-2.5">

              {/* EFT Bank */}
              <label 
                className={`p-3.5 border rounded-2xl flex items-start gap-3 cursor-pointer transition-all ${
                  paymentMethod === 'bank' 
                    ? 'border-black bg-black/5' 
                    : 'border-gray-200 bg-white hover:border-gray-400'
                }`}
                id="checkout-pay-label-bank"
              >
                <input
                  type="radio"
                  name="checkoutPaymentMethod"
                  value="bank"
                  checked={paymentMethod === 'bank'}
                  onChange={() => setPaymentMethod('bank')}
                  className="mt-1 text-black focus:ring-0 focus:outline-none focus:ring-offset-0 focus:ring-transparent focus:border-transparent cursor-pointer"
                />
                <span className="block text-xs">
                  <span className="font-bold text-black block">Direct Bank Transfer (EFT)</span>
                  <span className="block text-gray-400 mt-0.5 leading-tight text-[10px]">Make settlement directly into our Commonwealth Bank vault. Processing takes 12-24 hours.</span>
                </span>
              </label>

              {/* PayID */}
              <label 
                className={`p-3.5 border rounded-2xl flex items-start gap-3 cursor-pointer transition-all ${
                  paymentMethod === 'payid' 
                    ? 'border-black bg-black/5' 
                    : 'border-gray-200 bg-white hover:border-gray-400'
                }`}
                id="checkout-pay-label-payid"
              >
                <input
                  type="radio"
                  name="checkoutPaymentMethod"
                  value="payid"
                  checked={paymentMethod === 'payid'}
                  onChange={() => setPaymentMethod('payid')}
                  className="mt-1 text-black focus:ring-0 focus:outline-none focus:ring-offset-0 focus:ring-transparent focus:border-transparent cursor-pointer"
                />
                <span className="block text-xs">
                  <span className="font-bold text-black block">PayID Instant Requisition</span>
                  <span className="block text-gray-400 mt-0.5 leading-tight text-[10px]">Settles instantly using PayID. Requisition clears and schedules for same-day discrete courier dispatch.</span>
                </span>
              </label>

              {/* Crypto */}
              <label 
                className={`p-3.5 border rounded-2xl flex items-start gap-3 cursor-pointer transition-all relative ${
                  paymentMethod === 'crypto' 
                    ? 'border-black bg-black/5' 
                    : 'border-gray-200 bg-white hover:border-gray-400'
                }`}
                id="checkout-pay-label-crypto"
              >
                <input
                  type="radio"
                  name="checkoutPaymentMethod"
                  value="crypto"
                  checked={paymentMethod === 'crypto'}
                  onChange={() => setPaymentMethod('crypto')}
                  className="mt-1 text-black focus:ring-0 focus:outline-none focus:ring-offset-0 focus:ring-transparent focus:border-transparent cursor-pointer"
                />
                <span className="block text-xs">
                  <span className="font-bold text-black block">Cryptocurrency (USDT / BTC)</span>
                  <span className="block text-gray-400 mt-0.5 leading-tight text-[10px]">Secure, fast, and anonymous cryptographic settlement via USDT (TRC20) or Bitcoin (BTC).</span>
                </span>
              </label>

            </div>

            {/* Minimum Requisition Limit Alert */}
            {!isMinOrderMet && (
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl text-[11px] text-amber-800 space-y-1.5 leading-relaxed animate-fade-in">
                <p className="font-bold uppercase tracking-wider text-[9px] text-amber-900">⚠️ Minimum Order Value Required</p>
                {paymentMethod === 'crypto' ? (
                  <p>Crypto settlement allows a reduced minimum order of only <strong>AUD $50.00</strong>.</p>
                ) : (
                  <p>Standard transfers require a strict minimum order of <strong>AUD $150.00</strong> to cover production overhead.</p>
                )}
                <p className="font-medium">Current Subtotal: <strong className="text-black">${subtotal.toFixed(2)}</strong> (Needs ${(currentMinLimit - subtotal).toFixed(2)} more)</p>
              </div>
            )}

            {/* Terms and Conditions Checkbox */}
            <label className="flex items-start gap-2.5 cursor-pointer pt-2" id="checkout-terms-label">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-0.5 text-black focus:ring-0 focus:outline-none cursor-pointer rounded-sm border-gray-300"
              />
              <span className="text-[10px] text-gray-500 leading-tight">
                I agree to the <span className="font-semibold text-black underline">legal guidelines</span> stating that all replica bills purchased are strict film/tv props and will never be represented as legal tender.
              </span>
            </label>

            {/* PLACE ORDER SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={!isMinOrderMet || !termsAccepted || isSubmitting}
              className={`w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-md flex items-center justify-center gap-2 ${
                isMinOrderMet && termsAccepted && !isSubmitting
                  ? 'bg-black hover:bg-gold text-white hover:text-black cursor-pointer' 
                  : 'bg-gray-300 text-gray-400 cursor-not-allowed shadow-none'
              }`}
              id="btn-place-prop-order"
            >
              {isSubmitting ? 'Processing Requisition...' : 'Place Offline Requisition'}
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1 text-[10px] text-gray-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Symmetric encryption secure checkout</span>
            </div>

          </div>

        </div>

      </form>

    </div>
  );
}
