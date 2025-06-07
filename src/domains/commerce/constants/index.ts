/**
 * Commerce Domain Constants
 * All commerce-related constants including products, orders, and payments
 */

// Order status constants
export const ORDER_STATUS = {
  DRAFT: 'DRAFT',
  PENDING_APPROVAL: 'PENDING_APPROVAL',
  APPROVED: 'APPROVED',
  PENDING_PAYMENT: 'PENDING_PAYMENT',
  PAYMENT_CONFIRMED: 'PAYMENT_CONFIRMED',
  PROCESSING: 'PROCESSING',
  READY_TO_SHIP: 'READY_TO_SHIP',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED',
} as const;

// Payment status constants
export const PAYMENT_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED',
} as const;

// Product categories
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
} as const;

// Product units
export const PRODUCT_UNITS = {
  PIECE: 'PCS',
  KILOGRAM: 'KG',
  TON: 'TON',
  METER: 'M',
  SQUARE_METER: 'M2',
  CUBIC_METER: 'M3',
  LITER: 'L',
  PACK: 'PACK',
  BOX: 'BOX',
  SHEET: 'SHEET',
} as const;

// Steel grades
export const STEEL_GRADES = {
  CONCRETE_STEEL: ['BJTP 24', 'BJTP 40', 'BJTS 40', 'BJTS 50'],
  STRUCTURAL: ['SS400', 'SM490', 'A36', 'BJ37', 'BJ41'],
  LIGHT_STEEL: ['G550', 'Z100', 'Z150', 'Z180'],
} as const;

// Minimum order requirements
export const MINIMUM_ORDER = {
  RETAIL: 100, // 100 kg
  WHOLESALE: 1000, // 1 ton
  DISTRIBUTOR: 5000, // 5 tons
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 10000,
} as const;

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
} as const;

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
} as const;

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
} as const;

// Certifications
export const CERTIFICATIONS = {
  SNI: {
    name: 'SNI (Standar Nasional Indonesia)',
    description: 'Semua produk bersertifikat SNI',
  },
} as const;

// Type exports
export type OrderStatus = typeof ORDER_STATUS[keyof typeof ORDER_STATUS];
export type PaymentStatus = typeof PAYMENT_STATUS[keyof typeof PAYMENT_STATUS];
export type ProductCategory = typeof PRODUCT_CATEGORIES[keyof typeof PRODUCT_CATEGORIES];
export type ProductUnit = typeof PRODUCT_UNITS[keyof typeof PRODUCT_UNITS];
export type SteelGrade = keyof typeof STEEL_GRADES;
export type PricingTier = typeof PRICING_TIERS[keyof typeof PRICING_TIERS];
export type PaymentTerm = typeof PAYMENT_TERMS[keyof typeof PAYMENT_TERMS];
export type DeliveryOption = typeof DELIVERY_OPTIONS[keyof typeof DELIVERY_OPTIONS];