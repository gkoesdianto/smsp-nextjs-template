// Business constants for SMS Perkasa B2B Platform

// Company information
export const COMPANY = {
  NAME: 'SMS Perkasa',
  FULL_NAME: 'PT Sumber Makmur Surya Perkasa',
  TAGLINE: 'Distributor Baja dan Material Bangunan Terpercaya',
  ESTABLISHED: 2009,
  REGISTRATION_NUMBER: '', // To be obtained from company
  TAX_ID: '', // NPWP to be obtained from company
};

// Business hours (WIB - Western Indonesia Time)
export const BUSINESS_HOURS = {
  WEEKDAYS: {
    OPEN: '08:00',
    CLOSE: '17:00',
  },
  SATURDAY: {
    OPEN: '08:00',
    CLOSE: '17:00',
  },
  SUNDAY: 'CLOSED',
  HOLIDAYS: 'CLOSED',
  TIMEZONE: 'Asia/Jakarta',
};

// Product categories based on SMS Perkasa's offerings
export const PRODUCT_CATEGORIES = {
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

// Certifications
export const CERTIFICATIONS = {
  SNI: {
    name: 'SNI (Standar Nasional Indonesia)',
    description: 'Semua produk bersertifikat SNI',
  },
};

// Steel grades commonly used in Indonesia
export const STEEL_GRADES = {
  CONCRETE_STEEL: ['BJTP 24', 'BJTP 40', 'BJTS 40', 'BJTS 50'],
  STRUCTURAL: ['SS400', 'SM490', 'A36', 'BJ37', 'BJ41'],
  LIGHT_STEEL: ['G550', 'Z100', 'Z150', 'Z180'],
};

// Minimum order quantities (in kg)
export const MINIMUM_ORDER = {
  RETAIL: 100, // 100 kg
  WHOLESALE: 1000, // 1 ton
  DISTRIBUTOR: 5000, // 5 tons
};

// Pricing tiers
export const PRICING_TIERS = {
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

// Payment terms
export const PAYMENT_TERMS = {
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

// Delivery options
export const DELIVERY_OPTIONS = {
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

// Contact information
export const CONTACT = {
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

// Service areas
export const SERVICE_AREAS = {
  PRIMARY: ['Surabaya', 'Jakarta', 'Sidoarjo', 'Gresik'],
  SECONDARY: ['Jawa Timur', 'Jawa Tengah', 'Jawa Barat'],
  NATIONWIDE: true,
};

// Company features/benefits
export const COMPANY_BENEFITS = {
  QUALITY: 'Produk berkualitas bersertifikat SNI',
  SERVICE: 'Pelayanan terpercaya dan profesional',
  TRANSACTION: 'Transaksi aman dan mudah',
  PRICING: 'Harga distributor kompetitif',
  DELIVERY: 'Gratis ongkir area tertentu',
  ONLINE: 'Pembelian online via website & WhatsApp',
};