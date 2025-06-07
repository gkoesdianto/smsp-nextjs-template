/**
 * Logistics Domain Constants
 * Shipping, delivery, and logistics-related constants
 */

// Shipping constants
export const SHIPPING_CONSTANTS = {
  PROVIDERS: {
    JNE: 'JNE',
    TIKI: 'TIKI',
    ANTERAJA: 'ANTERAJA',
    INTERNAL: 'INTERNAL',
  },
  SERVICE_TYPES: {
    REG: 'REG', // Regular
    YES: 'YES', // Yakin Esok Sampai
    OKE: 'OKE', // Ongkos Kirim Ekonomis
    JTR: 'JTR', // JNE Trucking
  },
  PACKAGE_TYPES: {
    DOCUMENT: 'DOCUMENT',
    SMALL: 'SMALL',
    MEDIUM: 'MEDIUM',
    LARGE: 'LARGE',
    CARGO: 'CARGO',
  },
  MAX_WEIGHT_KG: 30,
  MAX_DIMENSION_CM: 150,
} as const;

// Type exports
export type ShippingProvider = typeof SHIPPING_CONSTANTS.PROVIDERS[keyof typeof SHIPPING_CONSTANTS.PROVIDERS];
export type ServiceType = typeof SHIPPING_CONSTANTS.SERVICE_TYPES[keyof typeof SHIPPING_CONSTANTS.SERVICE_TYPES];
export type PackageType = typeof SHIPPING_CONSTANTS.PACKAGE_TYPES[keyof typeof SHIPPING_CONSTANTS.PACKAGE_TYPES];