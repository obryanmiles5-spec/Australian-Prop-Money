export interface ProductPackageOption {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
  bundleValue: string;
  badge?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  longDescription: string;
  category: string;
  sku: string;
  seoTitle: string;
  metaDescription: string;
  stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock';
  relatedProducts: string[];
  features: string[];
  specifications: {
    [key: string]: string;
  };
  image?: string;
  gallery?: string[];
  packages?: ProductPackageOption[];
}

export const UK_PACKAGE_OPTIONS: ProductPackageOption[] = [
  {
    id: 'standard-package',
    name: 'Standard Package',
    price: 150,
    priceDisplay: '£150',
    bundleValue: 'You get £3,500',
  },
  {
    id: 'popular-package',
    name: 'Popular Package',
    price: 266.67,
    priceDisplay: '£266.67',
    bundleValue: 'You get £9,000',
    badge: 'Popular',
  },
  {
    id: 'pro-value',
    name: 'Pro Value',
    price: 666.67,
    priceDisplay: '£666.67',
    bundleValue: 'You get £28,000',
  },
  {
    id: 'bulk-production',
    name: 'Bulk Production',
    price: 2666.67,
    priceDisplay: '£2,666.67',
    bundleValue: 'You get £150,000',
  },
];

export const EURO_PACKAGE_OPTIONS: ProductPackageOption[] = [
  {
    id: 'standard-package',
    name: 'Standard Package',
    price: 150,
    priceDisplay: '€150',
    bundleValue: 'You get €3,500',
  },
  {
    id: 'popular-package',
    name: 'Popular Package',
    price: 266.67,
    priceDisplay: '€266.67',
    bundleValue: 'You get €9,000',
    badge: 'Popular',
  },
  {
    id: 'pro-value',
    name: 'Pro Value',
    price: 666.67,
    priceDisplay: '€666.67',
    bundleValue: 'You get €27,000',
  },
  {
    id: 'bulk-production',
    name: 'Bulk Production',
    price: 2666.67,
    priceDisplay: '€2,666.67',
    bundleValue: 'You get €150,000',
  },
];

export interface BlogPost {
  id: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  image?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'legality' | 'shipping' | 'ordering' | 'custom';
}

export interface Review {
  id: string;
  name: string;
  role: string;
  production: string;
  rating: number;
  comment: string;
  date: string;
  location?: string;
  verified?: boolean;
  headline?: string;
  verifiedBadge?: string;
}

export function getCategoryLabel(cat: string): string {
  const labels: Record<string, string> = {
    'prop-money-australia': 'Prop Money Australia',
    'australian-notes': 'Prop Money Australia',
    'prop-money-euro': 'Prop Money Euro',
    'prop-money-uk': 'Prop Money UK',
  };
  return labels[cat] || cat;
}

export const PRODUCTS: Product[] = [
  {
    id: '10-aud-old-prop-money',
    name: 'Buy $10 AUD (Old Design)',
    price: 200.00,
    description: 'High-fidelity replica $10 AUD banknote (classic design), engineered to match look and dimensions for film sets.',
    longDescription: 'This replica $10 AUD banknote captures the classic pre-2016 design elements. Meticulously designed for cinematic sets, it features correct color matching and matte non-reflective inks to prevent studio light flares, ensuring total realism on camera.',
    category: 'prop-money-australia',
    sku: 'AUD-10-OLD',
    seoTitle: 'Buy $10 AUD Old Design Prop',
    metaDescription: 'Shop realistic $10 AUD classic pre-2016 prop money stacks ($200 AUD). Double-sided matte paper prints compliant with RBA rules for 4K film shoots.',
    stockStatus: 'in-stock',
    relatedProducts: ['20-aud-old-prop-money', '50-aud-old-prop-money'],
    features: ['Matte non-glare ink', 'Double-sided crisp paper bond', 'Exact dimension matching', 'RBA guideline compliant marking'],
    specifications: {
      'Denomination': '$10 AUD',
      'Series': 'Classic (Old)',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'NOT LEGAL TENDER watermark'
    },
    image: '/images/products/10-aud-old.webp'
  },
  {
    id: '20-aud-old-prop-money',
    name: 'Buy $20 AUD (Old Design)',
    price: 200.00,
    description: 'Highly accurate $20 AUD prop bank note in the vintage pre-2016 style, optimized for realistic set dressing.',
    longDescription: 'This classic $20 AUD prop banknote is crafted specifically for action scenes, heist themes, and television dramas. It delivers high-resolution visual performance under direct studio key-lights without any artificial shine.',
    category: 'prop-money-australia',
    sku: 'AUD-20-OLD',
    seoTitle: 'Buy $20 AUD Old Design Prop',
    metaDescription: 'Order vintage pre-2016 $20 AUD prop money stacks printed on non-glare matte cotton paper for heist scenes, commercials, and RBA-compliant TV sets.',
    stockStatus: 'in-stock',
    relatedProducts: ['10-aud-old-prop-money', '50-aud-old-prop-money'],
    features: ['Professional lithographic style print', 'Perfect size matching', 'Zero-glare under high-intensity lights', 'RBA-compliant disclaimers'],
    specifications: {
      'Denomination': '$20 AUD',
      'Series': 'Classic (Old)',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'NOT LEGAL TENDER watermark'
    },
    image: '/images/products/20-aud-old.webp'
  },
  {
    id: '50-aud-old-prop-money',
    name: 'Buy $50 AUD (Old Design)',
    price: 200.00,
    description: 'Perfect replica of the classic $50 AUD polymer note, printed on non-glare prop paper.',
    longDescription: 'Our classic $50 AUD banknote replica is one of our most popular prop pieces. Printed with custom matte organic inks on high-density paper, it mimics the hand-feel and crisp sound of paper currency while remaining 100% compliant with national laws.',
    category: 'prop-money-australia',
    sku: 'AUD-50-OLD',
    seoTitle: 'Buy $50 AUD Old Design Prop',
    metaDescription: 'Pristine $50 AUD classic design prop banknotes on non-reflective matte paper. Built for close-ups, vault staging, and crisp counting audio on set.',
    stockStatus: 'in-stock',
    relatedProducts: ['20-aud-old-prop-money', '100-aud-old-prop-money'],
    features: ['Vibrant color replication', 'Heavy matte finish', 'Double-sided high-DPI print', '100% legal RBA compliance'],
    specifications: {
      'Denomination': '$50 AUD',
      'Series': 'Classic (Old)',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'NOT LEGAL TENDER watermark'
    },
    image: '/images/products/50-aud-old.webp'
  },
  {
    id: '100-aud-old-prop-money',
    name: 'Buy $100 AUD (Old Design)',
    price: 250.00,
    description: 'High-denomination $100 AUD classic note prop. Elegant double-sided printing on premium matte bond.',
    longDescription: 'Make a lasting impression in luxury scenes, ransom setups, or poker games. This classic $100 AUD prop bank note features meticulous detail on every millimetre, perfectly adapted for sharp cinematic focus.',
    category: 'prop-money-australia',
    sku: 'AUD-100-OLD',
    seoTitle: 'Buy $100 AUD Old Design Prop',
    metaDescription: 'High-denomination classic $100 AUD prop money stacks ($250 AUD) for briefcases and high-stakes cinema scenes. Double-sided matte finish, RBA compliant.',
    stockStatus: 'in-stock',
    relatedProducts: ['50-aud-old-prop-money', '100-aud-new-prop-money'],
    features: ['Rich high-contrast inks', 'Realistic visual depth', 'Authentic weight and handling', 'Clear prop markings'],
    specifications: {
      'Denomination': '$100 AUD',
      'Series': 'Classic (Old)',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'NOT LEGAL TENDER watermark'
    },
    image: '/images/products/100-aud-old.webp'
  },
  {
    id: '10-aud-new-prop-money',
    name: 'Buy $10 AUD (New Design)',
    price: 200.00,
    description: 'The modern-style $10 AUD note replica featuring correct color matching for high-definition close-up shots.',
    longDescription: 'This replica represents the latest generation of Australian $10 banknotes. Designed to mimic the vibrant colors and signature layout of the modern series, it is optimized for high-resolution 4K and 8K cinematic lenses.',
    category: 'prop-money-australia',
    sku: 'AUD-10-NEW',
    seoTitle: 'Buy $10 AUD New Design Prop',
    metaDescription: 'Shop modern-series $10 AUD prop money banknotes calibrated for 4K cinema lenses. Non-glare double-sided matte prints with fast Australia-wide dispatch.',
    stockStatus: 'in-stock',
    relatedProducts: ['20-aud-new-prop-money', '50-aud-new-prop-money'],
    features: ['Next-gen design layout', 'High fidelity color match', 'Thick organic paper base', 'Clear compliant disclaimer'],
    specifications: {
      'Denomination': '$10 AUD',
      'Series': 'Modern (New)',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'NOT LEGAL TENDER watermark'
    },
    image: '/images/products/10-aud-new.webp'
  },
  {
    id: '20-aud-new-prop-money',
    name: 'Buy $20 AUD (New Design)',
    price: 200.00,
    description: 'New-generation $20 AUD design prop note. Features matte non-reflective inks designed for modern film sensors.',
    longDescription: 'Optimized for modern camera sensors, this $20 AUD replica mimics the bold red hues of the contemporary Australian series. It is perfect for fast cash counts, wallet scene fillers, or dynamic action-packed close-ups.',
    category: 'prop-money-australia',
    sku: 'AUD-20-NEW',
    seoTitle: 'Buy $20 AUD New Design Prop',
    metaDescription: 'Order contemporary $20 AUD prop money stacks printed on anti-glare matte paper. Engineered for bright studio key lights and strict RBA compliance.',
    stockStatus: 'in-stock',
    relatedProducts: ['10-aud-new-prop-money', '50-aud-new-prop-money'],
    features: ['Bold new-series colors', 'Strict dimension compliance', 'Zero camera reflections', 'NOT LEGAL TENDER printed'],
    specifications: {
      'Denomination': '$20 AUD',
      'Series': 'Modern (New)',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'NOT LEGAL TENDER watermark'
    },
    image: '/images/products/20-aud-new.webp'
  },
  {
    id: '50-aud-new-prop-money',
    name: 'Buy $50 AUD (New Design)',
    price: 200.00,
    description: 'Next-gen $50 AUD prop note. Meticulously designed according to Reserve Bank of Australia compliance guidelines.',
    longDescription: 'Bring extreme accuracy to your heist, corporate boardroom, or luxury sets with the modern-style $50 AUD banknote replica. This high-demand prop utilizes deep yellow-gold pigments formulated strictly to avoid yellow flare under harsh flashes.',
    category: 'prop-money-australia',
    sku: 'AUD-50-NEW',
    seoTitle: 'Buy $50 AUD New Design Prop',
    metaDescription: 'Modern-series $50 AUD prop money stacks in deep yellow-gold matte inks preventing flash glare. RBA-compliant film props dispatched rapidly across Australia.',
    stockStatus: 'in-stock',
    relatedProducts: ['20-aud-new-prop-money', '100-aud-new-prop-money'],
    features: ['Vibrant next-gen graphics', 'Excellent hand-handling properties', 'Anti-reflective surface finish', 'Compliant disclaimer lettering'],
    specifications: {
      'Denomination': '$50 AUD',
      'Series': 'Modern (New)',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'NOT LEGAL TENDER watermark'
    },
    image: '/images/products/50-aud-new.webp'
  },
  {
    id: '100-aud-new-prop-money',
    name: 'Buy $100 AUD (New Design)',
    price: 250.00,
    description: 'Our highest denomination $100 AUD prop bank note (new series), perfect for cinematic high-stakes reveals.',
    longDescription: 'Complete your high-stakes narrative with the supreme next-generation $100 AUD replica note. Expertly color-graded for optimal video presence, it is the ideal prop for suitcases, safes, and detailed foreground counts.',
    category: 'prop-money-australia',
    sku: 'AUD-100-NEW',
    seoTitle: 'Buy $100 AUD New Design Prop',
    metaDescription: 'Flagship modern-series $100 AUD prop banknotes ($250 AUD). Double-sided 4K camera fidelity on non-glare matte paper with discreet local AU shipping.',
    stockStatus: 'in-stock',
    relatedProducts: ['50-aud-new-prop-money', '100-aud-old-prop-money'],
    features: ['Flawless digital replication', 'Unparalleled color depth', 'Double-sided precision mapping', 'RBA-compliant markings'],
    specifications: {
      'Denomination': '$100 AUD',
      'Series': 'Modern (New)',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'NOT LEGAL TENDER watermark'
    },
    image: '/images/products/100-aud-new.webp'
  },
  {
    id: '5-euro-prop-money',
    name: 'Buy €5 Euro Prop Notes',
    price: 150.00,
    description: 'Studio-grade €5 Euro prop banknotes (Europa series grey-green tones) printed double-sided on non-reflective matte paper for cinema, TV, and photography.',
    longDescription: 'Our €5 Euro prop notes deliver authentic European currency realism for everyday café scenes, continental dramas, and close-up film work. Printed double-sided on heavy matte cotton-bond paper to eliminate glare under 4K and 8K studio lighting while adhering strictly to European Central Bank reproduction rules.',
    category: 'prop-money-euro',
    sku: 'EUR-5-STD',
    seoTitle: 'Buy €5 Prop Money Euro Notes',
    metaDescription: 'Order camera-ready €5 Euro prop banknotes (€150–€2,666.67 packages) for film, TV, music videos, and theatre. Matte non-glare finish and ECB compliant.',
    stockStatus: 'in-stock',
    relatedProducts: ['10-euro-prop-money', '20-euro-prop-money', '50-euro-prop-money'],
    features: ['Double-sided €5 Euro Europa series print', 'Non-reflective matte paper for 4K cameras', 'Crisp realistic banknote handling sound', 'ECB compliant EURO PROP markings'],
    specifications: {
      'Denomination': '€5 EUR',
      'Series': 'Europa Series',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/5-euro-main.webp',
    gallery: [
      '/images/products/5-euro-gallery.webp'
    ],
    packages: EURO_PACKAGE_OPTIONS
  },
  {
    id: '10-euro-prop-money',
    name: 'Buy €10 Euro Prop Notes',
    price: 150.00,
    description: 'Realistic €10 Euro prop banknotes featuring signature terracotta-red Europa series tones calibrated on anti-glare matte paper for film and stage.',
    longDescription: 'Engineered for European-set productions, music videos, and tabletop inserts, our €10 Euro prop notes capture authentic warm red color depth without specular reflections. Printed double-sided on tactile matte paper with clear prop disclaimers conforming to ECB standards.',
    category: 'prop-money-euro',
    sku: 'EUR-10-STD',
    seoTitle: 'Buy €10 Prop Money Euro Notes',
    metaDescription: 'Shop realistic €10 Euro prop money bundles (€150–€2,666.67 packages) printed on non-glare matte paper for cinema, TV, and photography shoots.',
    stockStatus: 'in-stock',
    relatedProducts: ['5-euro-prop-money', '20-euro-prop-money', '50-euro-prop-money'],
    features: ['True-to-lens €10 Europa red color calibration', 'Zero specular glare under studio key lights', 'Double-sided sharp front and reverse detail', 'ECB compliant EURO PROP markings'],
    specifications: {
      'Denomination': '€10 EUR',
      'Series': 'Europa Series',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/10-euro-main.webp',
    gallery: [
      '/images/products/10-euro-gallery.webp'
    ],
    packages: EURO_PACKAGE_OPTIONS
  },
  {
    id: '20-euro-prop-money',
    name: 'Buy €20 Euro Prop Notes',
    price: 150.00,
    description: 'High-definition €20 Euro prop banknotes in signature Europa blue tones, crafted on double-calendered matte paper for 4K and 8K digital cinema cameras.',
    longDescription: 'Our bestselling €20 Euro prop notes bring crisp European blue architectural detail to international heist films, commercials, and fashion shoots. Printed double-sided on heavy matte cotton-bond stock for realistic cash-fan sound and glare-free exposure under bright production lighting.',
    category: 'prop-money-euro',
    sku: 'EUR-20-STD',
    seoTitle: 'Buy €20 Prop Money Euro Notes',
    metaDescription: 'Buy realistic €20 Euro prop money bundles (€150–€2,666.67 packages) for film sets, commercials, and photoshoots. 4K camera-ready matte finish.',
    stockStatus: 'in-stock',
    relatedProducts: ['50-euro-prop-money', '10-euro-prop-money', '100-euro-prop-money'],
    features: ['Authentic €20 Europa blue color gamut', 'Anti-reflective matte studio substrate', 'Double-sided crisp front and back registration', 'ECB compliant EURO PROP markings'],
    specifications: {
      'Denomination': '€20 EUR',
      'Series': 'Europa Series',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/20-euro-main.webp',
    gallery: [
      '/images/products/20-euro-gallery.webp'
    ],
    packages: EURO_PACKAGE_OPTIONS
  },
  {
    id: '50-euro-prop-money',
    name: 'Buy €50 Euro Prop Notes',
    price: 150.00,
    description: 'Camera-ready €50 Euro prop banknotes in rich Europa amber-orange hues, built for heist scenes, poker tables, and international commercial productions.',
    longDescription: 'The workhorse of European cinema productions, our €50 Euro prop notes pair warm amber-orange print fidelity with glare-free matte paper stock. Double-sided and tactile, every stack handles naturally on camera while displaying clear legal prop disclaimers.',
    category: 'prop-money-euro',
    sku: 'EUR-50-STD',
    seoTitle: 'Buy €50 Prop Money Euro Notes',
    metaDescription: 'Purchase camera-ready €50 Euro prop money bundles (€150–€2,666.67 packages) for cinema, TV, and photography. Non-glare matte paper with fast dispatch.',
    stockStatus: 'in-stock',
    relatedProducts: ['20-euro-prop-money', '100-euro-prop-money', '200-euro-prop-money'],
    features: ['Rich €50 Europa amber-orange print depth', 'Glare-free matte finish for studio lighting', 'Double-sided precision registration', 'ECB compliant EURO PROP markings'],
    specifications: {
      'Denomination': '€50 EUR',
      'Series': 'Europa Series',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/50-euro-main.webp',
    gallery: [
      '/images/products/50-euro-gallery.webp'
    ],
    packages: EURO_PACKAGE_OPTIONS
  },
  {
    id: '100-euro-prop-money',
    name: 'Buy €100 Euro Prop Notes',
    price: 150.00,
    description: 'High-denomination €100 Euro prop banknotes in crisp emerald-green Europa styling, engineered for high-stakes film reveals, briefcases, and music videos.',
    longDescription: 'Elevate vault sequences, luxury lifestyle shoots, and international thrillers with our €100 Euro prop notes. Printed double-sided with vibrant non-reflective emerald-green inks on heavy matte paper, they stay sharp in macro close-ups and comply fully with ECB prop guidelines.',
    category: 'prop-money-euro',
    sku: 'EUR-100-STD',
    seoTitle: 'Buy €100 Prop Money Euro Notes',
    metaDescription: 'Order high-denomination €100 Euro prop money bundles (€150–€2,666.67 packages) for film, TV, and music videos. Matte non-glare print and fast dispatch.',
    stockStatus: 'in-stock',
    relatedProducts: ['50-euro-prop-money', '200-euro-prop-money', '500-euro-prop-money'],
    features: ['Vibrant €100 Europa emerald-green tones', 'Zero camera reflection under key lights', 'Double-sided crisp banknote detail', 'ECB compliant EURO PROP markings'],
    specifications: {
      'Denomination': '€100 EUR',
      'Series': 'Europa Series',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/100-euro-main.webp',
    gallery: [
      '/images/products/100-euro-gallery.webp'
    ],
    packages: EURO_PACKAGE_OPTIONS
  },
  {
    id: '200-euro-prop-money',
    name: 'Buy €200 Euro Prop Notes',
    price: 150.00,
    description: 'Premium €200 Euro prop banknotes featuring warm yellow-gold Europa series artwork on double-calendered matte paper for luxury and heist scenes.',
    longDescription: 'Crafted for high-roller cinema scenes, European financial dramas, and editorial photography, our €200 Euro prop notes deliver vivid yellow-gold color fidelity without studio flare. Printed double-sided on substantial matte cotton-bond paper with unmistakable compliant prop markings.',
    category: 'prop-money-euro',
    sku: 'EUR-200-STD',
    seoTitle: 'Buy €200 Prop Money Euro Notes',
    metaDescription: 'Shop realistic €200 Euro prop banknotes (€150–€2,666.67 packages) printed on non-glare matte paper for high-stakes film, TV, and commercial sets.',
    stockStatus: 'in-stock',
    relatedProducts: ['100-euro-prop-money', '500-euro-prop-money', '50-euro-prop-money'],
    features: ['Vivid €200 Europa yellow-gold print clarity', 'Non-reflective matte paper for 4K/8K lenses', 'Double-sided crisp architectural detail', 'ECB compliant EURO PROP markings'],
    specifications: {
      'Denomination': '€200 EUR',
      'Series': 'Europa Series',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/200-euro-main.webp',
    gallery: [
      '/images/products/200-euro-gallery.webp'
    ],
    packages: EURO_PACKAGE_OPTIONS
  },
  {
    id: '500-euro-prop-money',
    name: 'Buy €500 Euro Prop Notes',
    price: 150.00,
    description: 'Iconic high-value €500 Euro prop banknotes in signature violet-purple styling, built for dramatic ransom drops, bank vaults, and cinema close-ups.',
    longDescription: 'Make an unmistakable visual statement in heist thrillers, music videos, and European crime dramas with our €500 Euro prop notes. Printed double-sided on anti-glare matte bond paper with rich violet-purple detail and clear legal markings compliant with European Central Bank rules.',
    category: 'prop-money-euro',
    sku: 'EUR-500-STD',
    seoTitle: 'Buy €500 Prop Money Euro Notes',
    metaDescription: 'Buy realistic €500 Euro prop money bundles (€150–€2,666.67 packages) for film vaults, music videos, and photography. Non-glare matte finish.',
    stockStatus: 'in-stock',
    relatedProducts: ['200-euro-prop-money', '100-euro-prop-money', '50-euro-prop-money'],
    features: ['Signature €500 violet-purple cinema color match', 'Glare-free matte studio paper finish', 'Double-sided high-DPI print registration', 'ECB compliant EURO PROP markings'],
    specifications: {
      'Denomination': '€500 EUR',
      'Series': 'First Series (€500)',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/500-euro-main.webp',
    gallery: [
      '/images/products/500-euro-gallery.webp'
    ],
    packages: EURO_PACKAGE_OPTIONS
  },
  {
    id: '5-gbp-prop-money',
    name: 'Buy £5 Prop Note',
    price: 150.00,
    description: 'Studio-grade £5 UK Sterling prop banknote (Winston Churchill Series G) printed on double-calendered matte paper for film, television, photography, and stage productions.',
    longDescription: 'Our £5 UK prop note delivers authentic on-camera realism for British-set scenes, everyday transactions, and close-up storytelling. Printed double-sided on non-reflective matte paper with crisp teal-blue detail and compliant markings aligned with Bank of England reproduction rules.',
    category: 'prop-money-uk',
    sku: 'GBP-5-STD',
    seoTitle: 'Buy £5 Prop Money UK Notes',
    metaDescription: 'Order camera-ready £5 UK Sterling prop money bundles (£150–£2,666.67 packages) for film, TV, and theatre. Non-glare matte paper and Bank of England compliant.',
    stockStatus: 'in-stock',
    relatedProducts: ['10-gbp-prop-money', '20-gbp-prop-money', '50-gbp-prop-money'],
    features: ['Double-sided £5 UK Sterling studio print', 'Non-reflective matte paper for 4K cameras', 'Crisp authentic paper handling sound', 'Bank of England compliant prop markings'],
    specifications: {
      'Denomination': '£5 GBP',
      'Series': 'Bank of England Series G',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/5-gbp-main.webp',
    gallery: [
      '/images/products/5-gbp-gallery.webp'
    ],
    packages: UK_PACKAGE_OPTIONS
  },
  {
    id: '10-gbp-prop-money',
    name: 'Buy £10 Prop Note',
    price: 150.00,
    description: 'Realistic £10 UK Sterling prop banknote (Jane Austen Series G) engineered with warm orange-brown cinema color calibration and anti-glare matte paper.',
    longDescription: 'Designed for close-up dialogue, London drama sets, and theatrical staging, our £10 UK prop note reproduces authentic Series G tones without studio reflection. Printed double-sided on tactile matte bond paper conforming strictly to Bank of England reproduction standards.',
    category: 'prop-money-uk',
    sku: 'GBP-10-STD',
    seoTitle: 'Buy £10 Prop Money UK Notes',
    metaDescription: 'Shop realistic £10 UK Sterling prop money bundles (£150–£2,666.67 packages) on non-glare matte paper for cinema, television, and photography shoots.',
    stockStatus: 'in-stock',
    relatedProducts: ['5-gbp-prop-money', '20-gbp-prop-money', '50-gbp-prop-money'],
    features: ['Authentic £10 Series G color accuracy', 'Zero specular glare under key lights', 'Double-sided sharp front and reverse detail', 'Bank of England compliant prop markings'],
    specifications: {
      'Denomination': '£10 GBP',
      'Series': 'Bank of England Series G',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/10-gbp-main.webp',
    gallery: [
      '/images/products/10-gbp-gallery.webp'
    ],
    packages: UK_PACKAGE_OPTIONS
  },
  {
    id: '20-gbp-prop-money',
    name: 'Buy £20 Prop Note',
    price: 150.00,
    description: 'High-definition £20 UK Sterling prop banknote (J.M.W. Turner Series G) featuring signature purple tones calibrated for 4K and 8K digital cinema lenses.',
    longDescription: 'Our bestselling £20 UK prop note brings crisp British Pound Sterling purple detail to heist briefs, music videos, and international film shoots. Printed double-sided on heavy matte cotton-bond paper for authentic cash-fan sound and glare-free exposure under intense set lighting.',
    category: 'prop-money-uk',
    sku: 'GBP-20-STD',
    seoTitle: 'Buy £20 Prop Money UK Notes',
    metaDescription: 'Buy realistic £20 UK Sterling prop money bundles (£150–£2,666.67 packages) for film sets, commercials, and photoshoots. 4K camera-ready matte finish.',
    stockStatus: 'in-stock',
    relatedProducts: ['50-gbp-prop-money', '10-gbp-prop-money', '5-gbp-prop-money'],
    features: ['True-to-lens £20 Series G purple gamut', 'Anti-reflective matte studio substrate', 'Double-sided crisp banknote detail', 'Bank of England compliant prop markings'],
    specifications: {
      'Denomination': '£20 GBP',
      'Series': 'Bank of England Series G',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/20-gbp-main.webp',
    gallery: [
      '/images/products/20-gbp-gallery.webp'
    ],
    packages: UK_PACKAGE_OPTIONS
  },
  {
    id: '50-gbp-prop-money',
    name: 'Buy £50 Prop Note',
    price: 150.00,
    description: 'Premium £50 UK Sterling prop banknote (Alan Turing Series G) crafted in rich crimson-red tones for high-stakes film reveals, briefcases, and commercial shoots.',
    longDescription: 'Built for feature-film money drops, luxury commercials, and dramatic close-ups, our £50 UK prop note pairs rich Bank of England crimson fidelity with non-reflective matte printing. Every note is double-sided, tactile, and clearly marked for legal media production.',
    category: 'prop-money-uk',
    sku: 'GBP-50-STD',
    seoTitle: 'Buy £50 Prop Money UK Notes',
    metaDescription: 'Purchase camera-ready £50 UK Sterling prop money bundles (£150–£2,666.67 packages) for cinema, TV, and photography. Non-glare matte paper, fast dispatch.',
    stockStatus: 'in-stock',
    relatedProducts: ['20-gbp-prop-money', '10-gbp-prop-money', '5-gbp-prop-money'],
    features: ['High-impact £50 Series G crimson print depth', 'Glare-free matte finish for studio lighting', 'Double-sided precision registration', 'Bank of England compliant prop markings'],
    specifications: {
      'Denomination': '£50 GBP',
      'Series': 'Bank of England Series G',
      'Material': 'Premium Double-Calendered Matte Paper',
      'Compliance': 'PROP ONLY — NOT LEGAL TENDER'
    },
    image: '/images/products/50-gbp-main.webp',
    gallery: [
      '/images/products/50-gbp-gallery.webp'
    ],
    packages: UK_PACKAGE_OPTIONS
  }
];
export const CATEGORIES: { id: string; name: string; description: string; image?: string; }[] = [
  {
    id: 'prop-money-australia',
    name: 'Prop Money Australia',
    description: 'Shop camera-ready Prop Money Australia ($10–$100 AUD old and new series) crafted on non-glare matte paper under Reserve Bank of Australia guidelines for film and Screen Australia-calibre shoots.',
    image: 'https://drive.google.com/thumbnail?id=18Lkpjp0VSgrZ2CHuB0Yo_gK-1pHbP-hU&sz=w1000'
  },
  {
    id: 'prop-money-euro',
    name: 'Prop Money Euro',
    description: 'Order realistic Prop Money Euro (€10–€200 studio banknotes) printed on non-reflective matte paper aligned with European Central Bank standards for international cinema and IMDb-featured dramas.',
    image: 'https://drive.google.com/thumbnail?id=1Ul3p4gB5lgf9blLh-oum3bm3VjFj1EL0&sz=w1000'
  },
  {
    id: 'prop-money-uk',
    name: 'Prop Money UK',
    description: 'Source studio-grade Prop Money UK (£10–£50 British Pound Sterling replica stacks) following Bank of England banknote rules for television and BFI stage productions.',
    image: '/images/prop-money-uk.jpg'
  }
];
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'how-to-tell-counterfeit-money-australia-vs-prop-money',
    title: 'How to Tell Counterfeit Money in Australia: Prop Money vs. Fake Cash',
    seoTitle: 'Counterfeit Money vs Prop Money in Australia',
    metaDescription: 'Learn the legal difference between counterfeit cash and RBA-compliant Australian prop money, how detectors react, and Crimes (Currency) Act penalties.',
    excerpt: 'Learn the difference between legal prop money, counterfeit cash, and what to do if you encounter fake notes in Australia. We cover detectors, penalties, and RBA compliance.',
    content: `When producing a film, it's crucial to understand the difference between legal **australian prop money** and illegal **counterfeit money**. Many people ask, "what is counterfeit money?" or "define counterfeit money"—it is illegal currency created to deceive. Legal **props money** and **fake australian money prop** notes are expressly designed *not* to deceive.

### How to Tell if Money is Fake in Australia
If you're wondering **how to tell if money is fake australia** or **how to tell counterfeit money australia**, the Reserve Bank of Australia (RBA) has clear guidelines. Real Australian notes are made of polymer. If you use a **fake money tester pen** or a **fake cash detector**, real notes have specific UV properties and clear windows. In contrast, our **australian prop money realistic** notes are printed on premium matte paper. They will fail any **counterfeit money tester**, **fake money detector**, or **false money detector**. 

### Counterfeit Money Detectors & ATMs
Will an ATM accept our props? Absolutely not. **ATM counterfeit money** detectors and regular bank scanners will immediately reject paper props. If you ever say "an **atm gave me fake money**", that is a serious banking issue—but our **aus prop money** is explicitly marked and sized differently so it cannot be mistaken for real currency in a machine. Whether it's a standard **australian counterfeit money detector** or a retail **pen test counterfeit money**, our props are designed to be safe and legally compliant for camera use only.

### The Law: Counterfeit Money Australia Penalty
The **counterfeit money australia penalty** is severe. The **minimum sentence for counterfeit money australia** can involve heavy fines and jail time under the Crimes (Currency) Act 1981. If you are caught **making counterfeit money**, **making fake money**, or using **fake money flex** notes to buy goods, you face federal charges. We strictly prohibit the use of our **prop money au** for anything other than media production. You cannot use it as **baccarat fake money** in a real casino, nor as **pokies fake money**. 

### What Do I Do With Fake Money?
If you find a **fake note australia** or suspect you have **australian counterfeit** cash in circulation (like the recent **fake money circulating tasmania** or **counterfeit money charges hervey bay**), do not spend it. Turn it into the local police. If you ask, "**will the bank replace fake money**?" the answer is no; you bear the loss. 

### Why Choose Our Australian Prop Money For Sale
We provide the **best fake money** for cinema. Whether you need a **bag of fake money**, **1 1 prop money**, **$100 prop money**, or even **fake american money** / **american prop money** for a US-based script shot in Sydney, we are your trusted supplier. Avoid sketchy **alibaba fake money** or **alibaba prop money** which often violates RBA size and material rules. We supply **ready prop money**, **aud prop money**, and **fake us dollars** (**fake usd**) that look incredible on camera but remain 100% legal.

From **fake notes australia** for indie films to a massive **1000 fake money** stack for a heist scene, our [Prop Money Australia collection](/shop/prop-money-australia)—including our flagship [$100 AUD New Design](/product/100-aud-new-prop-money) and [$50 AUD New Design](/product/50-aud-new-prop-money) stacks—provides the **realistic fake money australia online** experience without the legal risks of actual **counterfiet money**. Read more in our [Crimes (Currency) Act 1981 legal guide](/blog/legality-of-prop-money-australia-crimes-currency-act-1981-explained).`,
    date: '2026-08-25',
    category: 'Compliance',
    readTime: '6 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },

  {
    id: 'where-to-buy-realistic-australian-prop-money-film-photography',
    title: 'Where to Buy Realistic Australian Prop Money for Film & Photography',
    seoTitle: 'Where to Buy Realistic Prop Cash for Film',
    metaDescription: 'Looking for camera-ready replica cash in Sydney, Melbourne, or Brisbane? Learn what to look for and where to buy RBA-compliant prop banknotes.',
    excerpt: 'Looking for camera-ready replica cash in Sydney, Melbourne, or Brisbane? Our guide covers what to look for and where to buy premium, fully-compliant prop banknotes.',
    content: `Finding high-quality, realistic Australian prop money is a common challenge for independent filmmakers, commercial production companies, and photographers. When setting up a high-stakes scene or fashion shoot, the last thing you want is a fake bank note that looks like cheap photocopy paper or reflection-heavy plastic.

### What Makes Prop Money Look Realistic on Camera?
To achieve total immersion under 4K and 8K camera lenses, prop money must possess specific material and visual qualities:
1. **Matte Paper Finish:** Real polymer notes bounce light back directly into the lens, causing exposure blowouts. Calendered matte paper scatters light evenly, which mimics how currency is viewed in natural studio setups.
2. **Double-Sided Crisp Printing:** Stacks being handled by actors must look authentic from every single angle. Single-sided props quickly ruin the illusion if a note flips.
3. **Precision Size Scaling:** Authentic look and feel require dimension ratios that feel natural in hand and match legal guidelines.

### Where to Purchase Compliant Australian Props Online
For fast, private dispatch across Sydney, Melbourne, Brisbane, and beyond, our store offers premium non-glare, RBA-compliant banknotes. From individual stacks of $100 AUD, $50 AUD, and vintage old-style designs, to custom wholesale production orders, we supply the finest quality movie money in Australia.

**Ready to dress your set?** Explore our [Prop Money Australia](/shop/prop-money-australia), [Prop Money Euro](/shop/prop-money-euro), and [Prop Money UK](/shop/prop-money-uk) collections to secure high-fidelity props with fast shipping options.`,
    date: '2026-07-15',
    category: 'Production',
    readTime: '4 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'legality-of-prop-money-australia-crimes-currency-act-1981-explained',
    title: 'The Legality of Prop Money in Australia: Crimes (Currency) Act 1981 Explained',
    seoTitle: 'Legality of Prop Money: Crimes Act 1981',
    metaDescription: 'Is it legal to buy and use prop money in Australia? We explain the Crimes (Currency) Act 1981 and RBA guidelines so your film shoot stays compliant.',
    excerpt: 'Is it legal to buy and use replica prop money in Australia? We break down the Crimes (Currency) Act 1981 and Reserve Bank guidelines to ensure your production stays 100% compliant.',
    content: `Understanding the strict federal regulations surrounding replica currency in Australia is critical for every director, producer, and prop master. Reproducing currency incorrectly can lead to severe penalties, legal seizures, and production halts under the Crimes (Currency) Act 1981.

### The Reserve Bank of Australia (RBA) Guidelines
The RBA has set forth strict compliance standards to prevent confusion between artistic replicas and counterfeit legal tender. The core criteria include:
- **Distinctive Materials:** Prop cash should never be printed on polymer (plastic) substrate. Instead, non-glossy, heavy-bond calendered matte paper must be used.
- **Watermarks and Disclaimers:** All legal replicas must have prominent, high-contrast, easily readable markings. Our props feature the standard warning "PROP ONLY — NOT LEGAL TENDER" across both sides of the bills.
- **Tactile Differences:** The paper hand-feel, thickness, and stiffness must instantly signal to any handler that the note is an artistic replica, not circulating currency.

### Absolute Compliance for Peace of Mind
Our entire inventory is designed from the ground up to comply strictly with the Crimes (Currency) Act 1981. We combine legal-distinguishing features with stunning high-fidelity visual accuracy on camera, giving you the perfect visual results without any of the legal risks.

Keep your shoot safe and secure. Learn more about our compliance standards or browse our compliant [Prop Money Australia collections](/shop/prop-money-australia).`,
    date: '2026-07-14',
    category: 'Legal',
    readTime: '6 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'real-polymer-vs-matte-prop-money-keeping-film-sets-flare-free',
    title: 'Real Polymer vs. Matte Prop Money: Keeping Your Film Sets Flare-Free',
    seoTitle: 'Real Polymer vs Matte Prop Money for Film',
    metaDescription: 'Why do cinematographers avoid real polymer bills under studio lights? Discover how our double-calendered matte paper eliminates glare on 4K sets.',
    excerpt: 'Why do professional cinematographers refuse to use real polymer bills under studio key-lights? Discover how our matte paper finish eliminates glare and preserves perfect exposure.',
    content: `In the era of high-dynamic-range (HDR) digital cinema cameras like the ARRI Alexa, RED V-Raptor, and Sony Venice, lighting reflections are a constant battle. Real polymer (plastic) Australian banknotes possess a high-gloss specular surface that is notoriously difficult to film under high-intensity studio key-lights.

### The Problem with Real Banknotes
- **Specular Highlights:** Under studio lighting, real polymer notes reflect intense white highlights directly into the camera sensor, washing out details and creating distracting flares.
- **Color Distortion:** Plastic substrates shift under certain color temperatures, making real bills look unnaturally neon or plastic on digital screens.

### The Solution: Double-Calendered Matte Paper
Our prop notes are printed with organic matte inks on premium calendered, heavy-bond cotton matte paper. This creates a surface that:
1. **Scatters Light:** Evenly distributes studio illumination, ensuring every bill in a stack retains its rich color gradients on screen.
2. **Sounds Real:** Delivers the crisp, satisfying cash-rustle and tactile snap when counted by actors on camera.
3. **Hides Imperfections:** Maintains a pristine look under tight macro close-ups.

For professional results on your next television commercial or feature drama, explore our [Prop Money Australia](/shop/prop-money-australia) collection or request a [wholesale production quote](/wholesale) today.`,
    date: '2026-07-13',
    category: 'Production',
    readTime: '5 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'how-to-style-high-stakes-heist-scenes-bulk-cash-stacks',
    title: 'How to Style High-Stakes Heist Scenes with Bulk Prop Cash Stacks',
    seoTitle: 'Styling Heist Scenes with Bulk Prop Stacks',
    metaDescription: 'Tips from seasoned industry prop masters on how to arrange, band, and present bulk cash bundles to maximize screen scale and dramatic tension.',
    excerpt: 'Tips from seasoned industry prop masters on how to arrange, band, and present bulk cash bundles to maximize screen scale and dramatic tension.',
    content: `A classic bank heist, ransom drop, or back-alley trade is a staple of action thrillers. But creating a visually convincing million-dollar exchange requires more than just piling bills. It requires expert styling and staging.

### 1. Build Layered Textures
Instead of stacking cash in perfectly neat rows, stagger and overlap them in a "brick-style" overlapping pattern. This introduces shadows and highlights, giving the cash bundles a dramatic, heavy visual weight on camera.

### 2. Use Premium Heavy-Duty Paper Bands
Each bundle should be bound with structured, high-quality currency straps. Our pre-packaged bundles are secured with realistic bands that lock in the authentic shape, making handling and counting look fluid and convincing.

### 3. Build Multi-Stack Screen Scale
Want to achieve a massive visual scale for your heist? Request a [wholesale production quote](/wholesale) or browse our [Prop Money Australia](/shop/prop-money-australia) collection.`,
    date: '2026-07-12',
    category: 'Tutorial',
    readTime: '5 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'guide-to-rba-compliant-disclaimers-on-replica-australian-banknotes',
    title: 'A Guide to RBA Compliant Disclaimers on Replica Australian Banknotes',
    seoTitle: 'RBA Disclaimers on Replica Banknotes Guide',
    metaDescription: 'What makes replica cash legally safe to print and use? Learn about the design regulations of watermark markings and legal disclaimers.',
    excerpt: 'What makes replica cash legally safe to print and use? Learn about the design regulations of watermark markings and legal disclaimers.',
    content: `For prop buyers, distinguishing between "counterfeit" cash and "legal replica" props is critical. True counterfeit money attempts to deceive, whereas professional prop money is designed specifically for artistic representation with transparent, legally compliant markers.

### Anatomy of a Compliant Replica Note
To be safe for use in public film productions, theater, and corporate events, prop cash must contain obvious distinguishing factors:
- **No Holographic Foils:** Real Australian notes use complex window foils; compliant props omit these to ensure they cannot pass as legal tender in physical transactions.
- **Legal Tender Watermarks:** A bold, high-contrast disclaimer stating "PROP ONLY — NOT LEGAL TENDER" must be printed clearly on both sides of the note.
- **Distinctive Hand-feel:** Polymer substrate is restricted by the government. Legal replicas are always printed on high-grade matte cotton paper, providing an immediate tactile difference.

Our products meet all these benchmarks perfectly, protecting your shoot from legal complications while providing beautiful, camera-ready aesthetics.

Ensure compliance on your next shoot. Browse our certified [Prop Money Australia](/shop/prop-money-australia) to buy securely.`,
    date: '2026-07-11',
    category: 'Legal',
    readTime: '4 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'how-prop-masters-manage-and-age-movie-money-vintage-grit',
    title: 'How Prop Masters Manage and Age Movie Money for a Vintage Grit Aesthetic',
    seoTitle: 'How Prop Masters Age Movie Money for Film',
    metaDescription: 'Need worn, weathered, or vintage-looking cash for a gritty crime thriller? Learn these practical workshop techniques to age your prop money safely.',
    excerpt: 'Need worn, weathered, or vintage-looking cash for a gritty crime thriller? Learn these practical workshop techniques to age your prop money safely.',
    content: `Fresh, crisp banknotes straight out of the printer are perfect for high-stakes corporate deals or pristine bank vault scenes. However, if your script involves a back-alley ransom, drug deal, or an old treasure chest, shiny new cash will ruin the gritty visual atmosphere.

### The Workshop Guide to Aging Prop Money
Professional prop masters use several simple, safe techniques to add decades of wear-and-tear to replica cash in minutes:
1. **The Tea-Staining Bath:** Brew a strong batch of black tea. Lightly brush or dip individual prop bills in the tea, then let them air-dry. This adds a realistic, aged yellow-brown sepia tint.
2. **The Crumple and Flat Technique:** Crumple the notes into tight balls, then carefully flatten them out. Repeating this breaks down the paper fibers, giving them a soft, worn, heavily-circulated texture.
3. **Adding Sand & Dirt Textures:** Rub small amounts of fine gray charcoal powder or dry potting soil along the edges of the cash bundles. This replicates the grime that accumulates over years of circulation.

**Note:** Because our prop cash is printed on durable, double-calendered heavy-bond paper (never flimsy office paper), it can withstand intensive aging techniques without tearing or falling apart.

Get started on your gritty indie project with our [Prop Money Australia](/shop/prop-money-australia) stacks and style your perfect scene.`,
    date: '2026-07-09',
    category: 'Tutorial',
    readTime: '5 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'setting-up-realistic-bank-vault-scene-indie-budget',
    title: 'Setting Up a Realistic Bank Vault Scene on an Indie Budget',
    seoTitle: 'Bank Vault Film Scene on an Indie Budget',
    metaDescription: 'Learn how to design and build an authentic bank vault set using smart camera angles, lighting, and our bulk prop cash stacks.',
    excerpt: 'Learn how to design and build an authentic bank vault set using smart camera angles, lighting, and our bulk prop cash stacks.',
    content: `Staging a major bank heist scene on an independent budget can seem daunting. Building high-tech vaults and piles of secure safes can quickly drain your resources. However, with the right combination of tight camera angles, smart lighting, and high-quality bulk props, you can achieve a multi-million-dollar aesthetic on a modest budget.

### 1. Control the Frame with Tight Focal Lengths
You do not need to build an entire bank vault room. Focus the camera on a small, hyper-detailed corner of the set—such as a single security safe box or an open table. Using a telephoto lens with a shallow depth-of-field keeps the background beautifully blurred while drawing maximum attention to the cash bundles.

### 2. Build Multi-Million Dollar Piles on a Budget
Instead of buying individual notes, pair multi-stack orders from our [Prop Money Australia](/shop/prop-money-australia) range or request a [wholesale quote](/wholesale) to fill a tabletop or safe box, instantly selling the scale of the heist alongside [Prop Money Euro](/shop/prop-money-euro) and [Prop Money UK](/shop/prop-money-uk) options.

### 3. Mix Classic and Modern Denominations
Pair bulk stacks with individual old- and new-design Australian notes to add depth and foreground detail to close-up inserts.

**Ready to build your set?** Check out our [Prop Money Australia collection](/shop/prop-money-australia) to discover camera-ready notes for your production.`,
    date: '2026-07-08',
    category: 'Production',
    readTime: '5 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'how-to-make-prop-money-look-and-feel-real',
    title: 'How to Make Prop Money Look and Feel Real',
    seoTitle: 'Make Prop Money Look & Feel Real on Camera',
    metaDescription: 'Want to know how to make prop money feel real for your next film shoot? Learn practical techniques to weather and age matte replica notes safely.',
    excerpt: 'Want to know how to make prop money feel real for your next film shoot? Learn the secrets to weathering and aging australian prop money realistic.',
    content: `When shooting close-up scenes, directors always want the highest quality prop money. But even the best australian prop money can look too pristine out of the box. So, how to make prop money feel real? 

### Weathering Fake Australian Money Props
To make your fake australian money prop for sale look circulated, you need to break down the paper fibers slightly. 
1. **The Crumple Method:** Crumple your prop money australian dollars tightly, then smooth them out. This gives the [$100 AUD prop money](/product/100-aud-new-prop-money) a worn-in texture.
2. **Staining:** Use coffee or tea to lightly stain your fake money stack prop. This is especially useful for vintage [old design $50 AUD notes](/product/50-aud-old-prop-money). 

### Does MrBeast Use Prop Money?
Yes, large productions and YouTubers often use custom prop money or ready prop money for safety and visual impact. Using [Prop Money Australia stacks](/shop/prop-money-australia) ensures that sets remain secure while achieving the "money heist props" aesthetic. 

When you buy fake australian money props from us, you're getting double-sided, matte finish notes that already look fantastic on camera. Weathering them just adds that final touch of realism—see our [bank vault styling guide](/blog/setting-up-realistic-bank-vault-scene-indie-budget) for staging tips.`,
    date: '2026-08-01',
    category: 'Tutorial',
    readTime: '4 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'is-prop-money-illegal-australia-laws',
    title: 'Is Prop Money Illegal? Understanding Australia Laws',
    seoTitle: 'Is Prop Money Illegal in Australia? Laws',
    metaDescription: 'Is it legal to buy prop money in Australia? Explore federal reproduction laws and what makes our matte movie prop notes 100% legal on film sets.',
    excerpt: 'Is it illegal to buy prop money? We explore prop money australia laws and what makes our fake money props 100% legal to own and use on set.',
    content: `A common question we receive is: *is prop money illegal?* or *is it illegal to own prop money?* The short answer is no, it is perfectly legal to buy australian prop money and use it for artistic purposes, provided it follows the rules.

### Is Buying Prop Money Illegal?
Buying prop money is legal as long as the product adheres to the Reserve Bank of Australia (RBA) guidelines. Our [Prop Money Australia](/shop/prop-money-australia) series features the necessary disclaimers such as "PROP ONLY - NOT LEGAL TENDER". 

### Are They Counterfeit?
No. There is a distinct difference between a counterfeit money prop and a legal replica. Counterfeits attempt to deceive people into thinking they are real money. Our realistic prop money australia is designed strictly for cameras. We do not use polymer substrates (so no australian polymer prop money), which makes it instantly recognizable as a prop by touch. We also supply compliant [Prop Money Euro](/shop/prop-money-euro) and [Prop Money UK](/shop/prop-money-uk) stacks matching ECB and Bank of England rules.

If you are looking for where to buy australian prop money safely, explore our [delivery & ordering guide](/blog/where-to-buy-prop-money-in-australia-delivery-guide) or read our full [RBA disclaimer breakdown](/blog/guide-to-rba-compliant-disclaimers-on-replica-australian-banknotes).`,
    date: '2026-08-05',
    category: 'Legal',
    readTime: '5 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'is-prop-money-legal-in-australia-rba-reproduction-rules',
    title: 'Is Prop Money Legal in Australia? RBA Reproduction Rules & Guidelines',
    seoTitle: 'Is Prop Money Legal? RBA Rules Explained',
    metaDescription: 'Detailed legal guide to Reserve Bank of Australia prop money reproduction rules, Crimes (Currency) Act 1981, and compliant film prop banknotes.',
    excerpt: 'Detailed legal breakdown: Reserve Bank of Australia prop money guidelines, RBA reproduction rules, Crimes (Currency) Act 1981, and counterfeit vs prop money Australia.',
    content: `### Is Prop Money Legal in Australia?
Yes. Purchasing, possessing, and utilizing replica currency for artistic, educational, and theatrical purposes is completely legal under Australian Federal law and the **Crimes (Currency) Act 1981**, provided that the notes comply with the **Reserve Bank of Australia (RBA) reproduction rules and guidelines**.

### RBA Prop Money Reproduction Rules Explained
The Reserve Bank of Australia mandates strict guidelines to ensure imitation bank notes cannot be circulated as genuine currency:
1. **Material & Substrate Differences:** Real Australian banknotes are printed on advanced polymer bi-axially oriented polypropylene. Legal Australian prop money is printed on double-calendered matte paper or bond paper—never polymer.
2. **Prominent Disclaimers:** Every legal prop note displays prominent text such as *"PROP ONLY — NOT LEGAL TENDER"* or *"FOR MOTION PICTURE USE ONLY"*.
3. **Dimensions & Optical Properties:** Inks are engineered without reflective foils, micro-printing, or authentic holographic windows.

### Counterfeit vs Prop Money Australia
- **Counterfeit Money (Cash Counterfeit):** Defined as unauthorized reproductions created with the intent to deceive or pass off as genuine tender. Manufacturing or circulating counterfeit money in Australia carries penalties of up to 14 years imprisonment.
- **Prop Money AUD (Australian Dollar Prop Notes):** Specifically manufactured as non-negotiable set pieces for film production, theatre, music videos, and photography.

Whether you need a [$100 AUD new series prop stack](/product/100-aud-new-prop-money), a [$50 AUD note stack](/product/50-aud-new-prop-money), or bulk [wholesale bundles](/wholesale), our store provides 100% compliant, camera-ready replicas. Also read [counterfeit vs. prop cash differences](/blog/how-to-tell-counterfeit-money-australia-vs-prop-money).`,
    date: '2026-08-10',
    category: 'Legal',
    readTime: '6 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'where-to-buy-prop-money-in-australia-delivery-guide',
    title: 'Where to Buy Prop Money in Australia: Sydney, Melbourne, Brisbane & Perth Delivery',
    seoTitle: 'Buy Prop Money Australia & Express Shipping',
    metaDescription: 'Find where to buy prop money in Australia with discreet Sydney dispatch, express overnight delivery, full double-sided stacks, and wholesale bundles.',
    excerpt: 'Looking for where to buy prop money in Australia? Discover fast next day delivery, Afterpay options, full print double sided stacks, and wholesale prop money bundles.',
    content: `### Where to Buy Prop Money in Australia
Finding reliable, high-definition **movie prop money australia** locally used to be difficult. International shipments often face border seizures by Australian Border Force if not properly certified. Browse our [Prop Money Australia catalog](/shop/prop-money-australia) directly from our Sydney studio with express overnight delivery across NSW, VIC, QLD, WA, SA, ACT, and TAS.

### Sourcing for Film, TV, Music Videos & Events
- **Film Production Prop Money Sydney & Melbourne Theatre:** Designed with non-glare inks so studio key-lights and stage spotlights do not create flares on camera.
- **Prop Cash for Music Videos & Events:** Crisp bill dimensions engineered for dramatic rain, fan, and playback shots on set.
- **Cashier Training Prop Money Australia & Educational Mockups:** Ideal for banking institutions and retail staff training to recognize genuine vs non-negotiable cash.
- **Photography Prop Money AUD & High-Fashion Stills:** Vibrant color fidelity and high-contrast typography that look indistinguishable on 4K/8K macro lenses.

### Stacks & Bundles
Choose between full-print double-sided stacks like our [$100 AUD Old Design](/product/100-aud-old-prop-money), [Prop Money Euro](/shop/prop-money-euro), and [Prop Money UK](/shop/prop-money-uk), or request a custom [wholesale production quote](/wholesale) for massive volume set decoration. Review our [RBA legal guide](/blog/is-prop-money-legal-in-australia-rba-reproduction-rules) before ordering.`,
    date: '2026-08-15',
    category: 'Production',
    readTime: '5 min read',
    image: 'https://drive.google.com/thumbnail?id=1KjvH98mJVQDUJKvTGL6O-Bl6xaggGuRR&sz=w1000'
  },
  {
    id: 'prop-money-euro-guide-ecb-compliance-film-production',
    title: 'Prop Money Euro: Complete Guide to ECB Compliance & 4K Film Production',
    seoTitle: 'Prop Money Euro: ECB Rules & 4K Film Guide',
    metaDescription: 'Sourcing realistic Prop Money Euro (€5–€500) for film and TV? Learn ECB reproduction rules, matte lighting tips, and how to pair Euro and AUD stacks.',
    excerpt: 'Sourcing realistic Prop Money Euro (€10–€200) for international cinema and television? Learn European Central Bank reproduction rules, matte lighting tips, and how to pair Euro stacks with Prop Money Australia.',
    content: `### Prop Money Euro for International Cinema & Commercial Sets
Alongside our flagship [Prop Money Australia](/shop/prop-money-australia) collection, international co-productions and crime dramas frequently require **Prop Money Euro** (€5, €10, €20, €50, €100, €200, and €500 studio notes) for cross-border heists, European financial thrillers, and luxury editorial shoots.

### European Central Bank (ECB) Reproduction Standards
To keep your set 100% legally compliant, **Prop Money Euro** must adhere strictly to [European Central Bank banknote reproduction guidelines](https://www.ecb.europa.eu/euro/banknotes/html/index.en.html):
1. **Clear Specimen / Prop Markings:** Every replica Euro note features unmistakable "PROP ONLY — NOT LEGAL TENDER" markings across both faces so it can never be confused with legal tender.
2. **Non-Reflective Matte Cotton Stock:** Printed on double-calendered matte paper rather than genuine banknote security paper, preventing glare under studio key-lights and ensuring immediate tactile distinction.
3. **Zero Active Security Foils:** Genuine holographic stripes, raised intaglio ink, and UV-active security threads are intentionally omitted so notes fail every retail and ATM currency detector.

### Pairing Prop Money Australia, Prop Money Euro & Prop Money UK
Multi-currency vault scenes, airport customs sequences, and international espionage scripts look far more convincing when art departments mix [€50 Euro Prop Notes](/product/50-euro-prop-money), [€100 Euro Prop Notes](/product/100-euro-prop-money), [Prop Money Australia](/shop/prop-money-australia), and [Prop Money UK](/shop/prop-money-uk) stacks. Request a tailored studio quote via our [Wholesale page](/wholesale) for custom Euro runs dispatched discreetly from Sydney.`,
    date: '2026-08-20',
    category: 'Compliance',
    readTime: '5 min read',
    image: '/images/prop-money-euro.jpg'
  },
  {
    id: 'prop-money-uk-guide-bank-of-england-rules-film-tv',
    title: 'Prop Money UK: Bank of England Rules & Sourcing Realistic British Pound Notes',
    seoTitle: 'Prop Money UK: Bank of England Rules Guide',
    metaDescription: 'Everything art departments need to know about Prop Money UK (£5–£50 British Pound Sterling notes), Bank of England compliance rules, and matte printing.',
    excerpt: 'Everything art departments need to know about Prop Money UK (£10, £20, and £50 British Pound Sterling notes), Bank of England compliance rules, and non-glare studio printing.',
    content: `### Studio-Grade Prop Money UK for Television, Film & Stage
Whether you are shooting a London-set period drama, an international heist thriller, or a BFI-calibre stage play, **Prop Money UK** (£5, £10, £20, and £50 British Pound Sterling prop stacks) delivers authentic visual depth alongside our flagship [Prop Money Australia](/shop/prop-money-australia) line.

### Bank of England Reproduction Guidelines
Legitimate **Prop Money UK** is produced strictly in accordance with [Bank of England banknote reproduction standards](https://www.bankofengland.co.uk/banknotes/using-images-of-banknotes):
1. **Matte Paper Instead of Polymer:** Modern genuine UK banknotes use glossy polymer film that creates harsh specular hotspots under cinema lights. Our studio UK prop notes use double-calendered matte paper for zero camera flare and instant tactile differentiation.
2. **Prominent Non-Negotiable Disclaimers:** Every note displays bold, non-erasable "PROP ONLY — NOT LEGAL TENDER" typography on both sides.
3. **Zero Metallic Foils or Holograms:** All circulating security windows and metallic foils are omitted so props cannot pass any counterfeit detector or banking scanner.

### Ordering Prop Money Australia, Prop Money Euro & Prop Money UK
Need rapid dispatch across Australia without international customs delays? Shop our [£20 UK Prop Notes](/product/20-gbp-prop-money), [£50 UK Prop Notes](/product/50-gbp-prop-money), and [Prop Money Australia](/shop/prop-money-australia) online, or submit your brief for [Prop Money UK](/shop/prop-money-uk) and [Prop Money Euro](/shop/prop-money-euro) via our [Wholesale studio desk](/wholesale).`,
    date: '2026-08-22',
    category: 'Compliance',
    readTime: '5 min read',
    image: '/images/prop-money-uk.jpg'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'legality',
    question: 'Is prop money legal in Australia and what are the RBA prop money reproduction rules?',
    answer: 'Yes, prop money is 100% legal in Australia for artistic, film, television, theatre, educational, and commercial photography purposes. Under the **Reserve Bank of Australia (RBA) prop money guidelines** and the **Crimes (Currency) Act 1981**, legal prop money must have distinguishable visual differences, feature clear disclaimers like "PROP ONLY — NOT LEGAL TENDER", and be printed on specialty non-reflective matte paper rather than authentic polymer substrate. Our Australian prop money adheres strictly to these RBA reproduction rules.'
  },
  {
    category: 'legality',
    question: 'Counterfeit vs Prop Money Australia: What is the difference between counterfeit cash and legal prop notes?',
    answer: 'There is a critical legal difference between **counterfeit money** and **prop money aud**: **Counterfeit money** (or fake money counterfeit / cash counterfeit) refers to illegal reproductions made with the fraudulent intent to deceive and pass as real legal tender in circulation—which is a severe federal crime in Australia. In contrast, **australian dollar prop notes** and **movie prop money australia** are manufactured strictly as non-negotiable, non-polymer visual tools for cameras, labeled with legal disclaimers, and fail all counterfeit detector tests.'
  },
  {
    category: 'ordering',
    question: 'Where to buy prop money in Australia and how fast is delivery?',
    answer: 'You can buy high-quality **realistic prop money australia** directly from our online store. We provide **prop money australia next day delivery** and express dispatch from our Sydney warehouse across Sydney, Melbourne, Brisbane, Perth, Adelaide, Gold Coast, Hobart, and Canberra. We also support flexible payment options including **prop money australia Afterpay**, PayID instant, direct bank transfer, and cryptocurrency.'
  },
  {
    category: 'ordering',
    question: 'What is the difference between full print prop money AUD, double sided prop money Australia, and blank filler stacks?',
    answer: 'We supply both formats for every production requirement: **Full print prop money AUD** (or **double sided prop money australia**) features 100 complete, double-sided printed notes with high-resolution artwork on the front and back of every single bill in the stack. **Blank filler prop money stacks australia** feature authentic double-sided top and bottom bills with blank filler paper in between, designed for budget-friendly background set filling and large vault scenes.'
  },
  {
    category: 'ordering',
    question: 'Do you sell prop 100 dollar note Australia, prop 50 dollar note Australia, and prop 20 dollar note AUD?',
    answer: 'Yes! We manufacture the full range of Australian currency denominations: **prop 100 dollar note australia** (both classic vintage design and **new series 100 aud prop money**), **prop 50 dollar note australia**, **prop 20 dollar note aud**, and $10 AUD notes. We also offer **prop money 10000 stack aud** options and custom wholesale orders for heist and luxury shoots.'
  },
  {
    category: 'custom',
    question: 'Can prop money be used for music videos, theatre, and cashier training?',
    answer: 'Yes! Our **prop cash for music videos australia** is specifically weighted for clean camera playback and tosses without clumping. We also supply **film production prop money sydney**, **theatre prop money melbourne**, **tv production money props brisbane**, **photography prop money aud**, and **cashier training prop money australia** for banks and retail staff simulation.'
  },
  {
    category: 'ordering',
    question: 'How to get prop money for videos, YouTube skits, or prank prop money in Australia?',
    answer: 'Ordering is seamless: browse our catalog of **cheap prop money australia** and **prop money bundle australia** packages, add your desired stacks to cart, and checkout with fast express delivery. Please note: while used for entertainment and creative skits, prop notes must never be used to attempt purchases in retail stores or public businesses.'
  },
  {
    category: 'ordering',
    question: 'Do you offer wholesale prop money Australia for high-volume film studios?',
    answer: 'Yes! For large-scale cinematic productions, streaming series, and commercial art departments, we offer **wholesale prop money australia** multi-stack orders with volume discounts, as well as custom studio runs for **Prop Money Euro** and **Prop Money UK**. You can submit custom quotes via our Wholesale page.'
  },
  {
    category: 'legality',
    question: 'Do you supply Prop Money Euro and how does it comply with European Central Bank rules?',
    answer: 'Yes! Alongside our core **Prop Money Australia** inventory, we produce studio-grade **Prop Money Euro** (€10, €20, €50, €100, and €200 notes) aligned with European Central Bank (ECB) reproduction standards. Every Euro prop note is printed on non-glare matte paper with prominent "PROP ONLY — NOT LEGAL TENDER" disclaimers and zero security foils.'
  },
  {
    category: 'legality',
    question: 'Can I order Prop Money UK (British Pound Sterling) for film, TV, or theatre?',
    answer: 'Yes! Our art department fulfills custom studio orders for **Prop Money UK** (£10, £20, and £50 British Pound Sterling stacks) following Bank of England reproduction guidelines. Printed on matte non-polymer paper with clear legal disclaimers, our UK prop stacks ship discreetly from our Sydney studio alongside **Prop Money Australia** and **Prop Money Euro**.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Marcus Vance',
    role: 'Lead Prop Master',
    production: 'Sydney Crime Syndicate (TV Series)',
    location: 'Sydney, NSW',
    headline: 'Unmatched 4K camera quality with zero lens glare',
    rating: 5,
    comment: 'The quality of these notes is stunning. Under our 4K ARRI Alexa cameras, there is absolutely zero reflection or lighting flare. The matte paper feel is extremely realistic for cash counting closeups.',
    date: '2 days ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-2',
    name: 'Sarah Chen',
    role: 'Art Director',
    production: 'The Great Vault Heist (Feature Film)',
    location: 'Melbourne, VIC',
    headline: 'Centerpiece for our bank vault scenes',
    rating: 5,
    comment: 'Ordered multiple $100 AUD prop stacks for our shoot. They were the centerpiece of our bank vault scenes. Secure, fast delivery and completely compliant with Reserve Bank of Australia legal guidelines.',
    date: '4 days ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-3',
    name: 'David Thompson',
    role: 'Commercial Photographer',
    production: 'Premium Fashion & Luxury Editorial',
    location: 'Brisbane, QLD',
    headline: 'Macro focus details are flawless',
    rating: 5,
    comment: 'The macro focus details are top-notch. The double-sided print matches perfectly and the colors are extremely vibrant. Essential for high-fashion studio closeups.',
    date: '1 week ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-4',
    name: 'Liam O’Connor',
    role: 'Production Designer',
    production: 'Gold Coast Action Thriller',
    location: 'Gold Coast, QLD',
    headline: 'Dispatched locally with zero customs delays',
    rating: 5,
    comment: 'We used to risk international customs seizures when ordering from overseas prop companies. Australian Prop Money delivers in 24 hours right from their local warehouse. Total lifesaver on set.',
    date: '1 week ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-5',
    name: 'Elena Rossi',
    role: 'Head of Props & Stage Wardrobe',
    production: 'State Theatre Company of NSW',
    location: 'Sydney, NSW',
    headline: 'No lighting reflection under heavy stage spots',
    rating: 5,
    comment: 'Stage lights usually bounce glaring reflections off fake polymer plastic. The specialty matte coating on these notes absorbs overhead theatre lighting beautifully while looking genuine to the front row.',
    date: '2 weeks ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-6',
    name: 'James MacIntyre',
    role: 'Music Video Director',
    production: 'Sony Music Australia Artist Video',
    location: 'Melbourne, VIC',
    headline: 'Distressed hand-aged stacks look legendary',
    rating: 5,
    comment: 'The aged/weathered stacks look insanely authentic on camera. They fan out cleanly during playback and don’t clump together like cheaper paper copies. 10/10 recommendation.',
    date: '2 weeks ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-7',
    name: 'Chloe Dupont',
    role: 'Stunt & SFX Coordinator',
    production: 'Warner Bros. Studios Production',
    location: 'Gold Coast, QLD',
    headline: 'Armored drop and stunt-test approved',
    rating: 5,
    comment: 'Used over 40 stacks for an armored truck drop and pyrotechnic dispersion sequence. The durability and paper weight felt weighted and realistic when airborne.',
    date: '3 weeks ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-8',
    name: 'Ryan Fitzpatrick',
    role: 'Senior Lecturer in Cinematography',
    production: 'AFTRS & Screen Academy',
    location: 'Adelaide, SA',
    headline: 'Exceptional teaching aid for film students',
    rating: 5,
    comment: 'We supply our lighting and cinematography workshops with these prop notes so student camera crews can master legal prop handling and framing.',
    date: '3 weeks ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-9',
    name: 'Hannah Becker',
    role: 'Set Decorator & Stylist',
    production: 'Stan Original Drama Series',
    location: 'Sydney, NSW',
    headline: 'The currency straps & bundle bands are perfect',
    rating: 5,
    comment: 'Every stack comes wrapped in authentic banking currency bands. It saves our art department hours of manual prep work on shoot days.',
    date: '1 month ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-10',
    name: 'Mitchell Thorne',
    role: 'Director of Photography',
    production: 'True Crime Mini-Series',
    location: 'Perth, WA',
    headline: 'Crisp on RED V-Raptor 8K at f/1.4 aperture',
    rating: 5,
    comment: 'Shot full 8K macro inserts with anamorphic glass. The ink saturation and non-specular finish maintained absolute realism without any digital moiré effect.',
    date: '1 month ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-11',
    name: 'Jessica Wright',
    role: 'Executive Producer',
    production: 'Fintech Commercial Campaign',
    location: 'Melbourne, VIC',
    headline: 'Discrete packaging and instantaneous PayID billing',
    rating: 5,
    comment: 'Super fast invoice turnaround and discrete unmarked shipping. Our finance department appreciated the formal tax invoicing and prompt tracking alerts.',
    date: '1 month ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-12',
    name: 'Anthony Rizzo',
    role: 'Master Prop Fabricator',
    production: 'Australian Guild of Screen Artisans',
    location: 'Sydney, NSW',
    headline: 'Strict RBA compliance with cinematic fidelity',
    rating: 5,
    comment: 'The legal disclaimers are placed thoughtfully so they don’t intrude into hero angles, while ensuring full adherence to Crimes (Currency) Act 1981 rules.',
    date: '1 month ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-13',
    name: 'Benjamin Cole',
    role: 'Cinematographer',
    production: 'Indie Film Festival Nominee',
    location: 'Brisbane, QLD',
    headline: 'Accurate Australian color palette reproduction',
    rating: 5,
    comment: 'Color consistency across the $50 yellow/gold and $100 green notes was spot on with real Australian notes under DaVinci Resolve color grading.',
    date: '2 months ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-14',
    name: 'Sophie Macarthur',
    role: 'Production Manager',
    production: 'National Security Training Film',
    location: 'Canberra, ACT',
    headline: '100% compliant and accepted by government clearance',
    rating: 5,
    comment: 'Needed certified legal prop notes for an institutional law enforcement training piece. Clean documentation and stellar product craftsmanship.',
    date: '2 months ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  },
  {
    id: 'rev-15',
    name: 'Daniel Novak',
    role: 'VFX & Physical Props Supervisor',
    production: 'Sci-Fi Feature Co-Production',
    location: 'Gold Coast, QLD',
    headline: 'Saved our budget thousands over digital VFX currency',
    rating: 5,
    comment: 'Replacing digital CGI cash with physical Australian Prop Money stacks saved us tens of thousands in post-production compositor hours. Essential gear.',
    date: '2 months ago',
    verified: true,
    verifiedBadge: 'Verified Order'
  }
];
