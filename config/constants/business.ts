// Business constants for SMS Perkasa B2B Platform

// Company information interface
interface CompanyInfo {
  NAME: string;
  FULL_NAME: string;
  TAGLINE: string;
  ESTABLISHED: number;
  REGISTRATION_NUMBER: string;
  TAX_ID: string;
}

// Business hours interface
interface TimeSlot {
  OPEN: string;
  CLOSE: string;
}

interface BusinessHours {
  WEEKDAYS: TimeSlot;
  SATURDAY: TimeSlot;
  SUNDAY: 'CLOSED';
  HOLIDAYS: 'CLOSED';
  TIMEZONE: string;
}

// Product category interface
interface ProductCategory {
  id: string;
  name: string;
  description: string;
}

interface ProductCategories {
  STEEL_BARS: ProductCategory;
  HOLLOW_STEEL: ProductCategory;
  LIGHT_STEEL: ProductCategory;
  STRUCTURAL_STEEL: ProductCategory;
  STEEL_PLATES: ProductCategory;
  STEEL_PIPES: ProductCategory;
  WIRE_PRODUCTS: ProductCategory;
  ROOFING: ProductCategory;
}

// Certification interface
interface Certification {
  name: string;
  description: string;
}

interface Certifications {
  SNI: Certification;
}

// Steel grades interface
interface SteelGrades {
  CONCRETE_STEEL: string[];
  STRUCTURAL: string[];
  LIGHT_STEEL: string[];
}

// Minimum order interface
interface MinimumOrder {
  RETAIL: number;
  WHOLESALE: number;
  DISTRIBUTOR: number;
}

// Pricing tier interface
interface PricingTier {
  name: string;
  minQty: number;
  maxQty: number | null;
  discount: number;
}

interface PricingTiers {
  RETAIL: PricingTier;
  WHOLESALE: PricingTier;
  DISTRIBUTOR: PricingTier;
}

// Payment term interface
interface PaymentTerm {
  id: string;
  name: string;
  days: number;
}

interface PaymentTerms {
  CASH: PaymentTerm;
  TRANSFER: PaymentTerm;
  TEMPO: PaymentTerm;
}

// Delivery option interface
interface DeliveryOption {
  id: string;
  name: string;
  description: string;
}

interface DeliveryOptions {
  PICKUP: DeliveryOption;
  DELIVERY: DeliveryOption;
  EXPRESS: DeliveryOption;
}

// Contact information interfaces
interface Phone {
  MAIN: string;
  WHATSAPP: string;
}

interface Email {
  INFO: string;
  SALES: string;
}

interface Address {
  STREET: string;
  AREA: string;
  DISTRICT: string;
  CITY: string;
  PROVINCE: string;
  POSTAL_CODE: string;
  COUNTRY: string;
}

interface Contact {
  PHONE: Phone;
  EMAIL: Email;
  ADDRESS: Address;
  WEBSITE: string;
}

// Service areas interface
interface ServiceAreas {
  PRIMARY: string[];
  SECONDARY: string[];
  NATIONWIDE: boolean;
}

// Company benefits interface
interface CompanyBenefits {
  QUALITY: string;
  SERVICE: string;
  TRANSACTION: string;
  PRICING: string;
  DELIVERY: string;
  ONLINE: string;
}

// Export constants with proper types
export const COMPANY: CompanyInfo = {
  NAME: 'SMS Perkasa',
  FULL_NAME: 'PT Sumber Makmur Surya Perkasa',
  TAGLINE: 'Distributor Baja dan Material Bangunan Terpercaya',
  ESTABLISHED: 2012,
  REGISTRATION_NUMBER: '', // To be obtained from company
  TAX_ID: '', // NPWP to be obtained from company
};

export const BUSINESS_HOURS: BusinessHours = {
  WEEKDAYS: {
    OPEN: '08:30',
    CLOSE: '17:00',
  },
  SATURDAY: {
    OPEN: '08:30',
    CLOSE: '14:00',
  },
  SUNDAY: 'CLOSED',
  HOLIDAYS: 'CLOSED',
  TIMEZONE: 'Asia/Jakarta',
};

export const PRODUCT_CATEGORIES: ProductCategories = {
  STEEL_BARS: {
    id: 'steel-bars',
    name: 'Besi Baja',
    description: 'Besi beton, besi ulir, besi polos',
  },
  HOLLOW_STEEL: {
    id: 'hollow-steel',
    name: 'Baja Hollow',
    description: 'Hollow kotak, hollow bulat, hollow rectangular',
  },
  LIGHT_STEEL: {
    id: 'light-steel',
    name: 'Baja Ringan',
    description: 'Rangka atap baja ringan, C-channel, reng',
  },
  STRUCTURAL_STEEL: {
    id: 'structural-steel',
    name: 'Baja Struktur',
    description: 'H-beam, I-beam, WF, CNP, UNP',
  },
  STEEL_PLATES: {
    id: 'steel-plates',
    name: 'Plat Baja',
    description: 'Plat hitam, plat kapal, plat bordes',
  },
  STEEL_PIPES: {
    id: 'steel-pipes',
    name: 'Pipa Baja',
    description: 'Pipa hitam, pipa galvanis, pipa seamless',
  },
  WIRE_PRODUCTS: {
    id: 'wire-products',
    name: 'Produk Kawat',
    description: 'Wiremesh, kawat duri, kawat bendrat',
  },
  ROOFING: {
    id: 'roofing',
    name: 'Atap & Accessories',
    description: 'Spandek, genteng metal, accessories atap',
  },
};

export const CERTIFICATIONS: Certifications = {
  SNI: {
    name: 'SNI (Standar Nasional Indonesia)',
    description: 'Semua produk bersertifikat SNI',
  },
};

export const STEEL_GRADES: SteelGrades = {
  CONCRETE_STEEL: ['BJTP 24', 'BJTP 40', 'BJTS 40', 'BJTS 50'],
  STRUCTURAL: ['SS400', 'SM490', 'A36', 'BJ37', 'BJ41'],
  LIGHT_STEEL: ['G550', 'Z100', 'Z150', 'Z180'],
};

export const MINIMUM_ORDER: MinimumOrder = {
  RETAIL: 100, // 100 kg
  WHOLESALE: 1000, // 1 ton
  DISTRIBUTOR: 5000, // 5 tons
};

export const PRICING_TIERS: PricingTiers = {
  RETAIL: {
    name: 'Retail',
    minQty: 0,
    maxQty: 999,
    discount: 0,
  },
  WHOLESALE: {
    name: 'Grosir',
    minQty: 1000,
    maxQty: 4999,
    discount: 3, // 3% discount
  },
  DISTRIBUTOR: {
    name: 'Distributor',
    minQty: 5000,
    maxQty: null,
    discount: 5, // 5% discount
  },
};

export const PAYMENT_TERMS: PaymentTerms = {
  CASH: {
    id: 'cash',
    name: 'Cash',
    days: 0,
  },
  TRANSFER: {
    id: 'transfer',
    name: 'Transfer Bank',
    days: 0,
  },
  TEMPO: {
    id: 'tempo',
    name: 'Tempo (Khusus Member)',
    days: 30,
  },
};

export const DELIVERY_OPTIONS: DeliveryOptions = {
  PICKUP: {
    id: 'pickup',
    name: 'Ambil Sendiri',
    description: 'Ambil di gudang kami',
  },
  DELIVERY: {
    id: 'delivery',
    name: 'Pengiriman',
    description: 'Gratis ongkir area tertentu',
  },
  EXPRESS: {
    id: 'express',
    name: 'Pengiriman Express',
    description: 'Pengiriman hari yang sama',
  },
};

export const CONTACT: Contact = {
  PHONE: {
    MAIN: '+62 31 5345215',
    WHATSAPP: '+62 811 268 9889',
  },
  EMAIL: {
    INFO: 'info@smsperkasa.com',
    SALES: 'sales@smsperkasa.com',
  },
  ADDRESS: {
    STREET: 'Jl. Bkr Pelajar No. 51',
    AREA: 'Ketabang',
    DISTRICT: 'Kec. Genteng',
    CITY: 'Surabaya',
    PROVINCE: 'Jawa Timur',
    POSTAL_CODE: '60272',
    COUNTRY: 'Indonesia',
  },
  WEBSITE: 'https://www.smsperkasa.com',
};

export const SERVICE_AREAS: ServiceAreas = {
  PRIMARY: ['Surabaya', 'Jakarta', 'Sidoarjo', 'Gresik'],
  SECONDARY: ['Jawa Timur', 'Jawa Tengah', 'Jawa Barat'],
  NATIONWIDE: true,
};

export const COMPANY_BENEFITS: CompanyBenefits = {
  QUALITY: 'Produk berkualitas bersertifikat SNI',
  SERVICE: 'Pelayanan terpercaya dan profesional',
  TRANSACTION: 'Transaksi aman dan mudah',
  PRICING: 'Harga distributor kompetitif',
  DELIVERY: 'Gratis ongkir area tertentu',
  ONLINE: 'Pembelian online via website & WhatsApp',
};