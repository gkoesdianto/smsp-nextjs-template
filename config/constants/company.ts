/**
 * Company Information Constants
 * Static information about SMS Perkasa company
 */

// Company information
export const COMPANY = {
  NAME: 'SMS Perkasa',
  FULL_NAME: 'PT Sumber Makmur Surya Perkasa',
  TAGLINE: 'Distributor Baja dan Material Bangunan Terpercaya',
  ESTABLISHED: 2012,
  REGISTRATION_NUMBER: '', // To be obtained from company
  TAX_ID: '', // NPWP to be obtained from company
} as const;

// Business hours
export const BUSINESS_HOURS = {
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
} as const;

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
} as const;

// Service areas
export const SERVICE_AREAS = {
  PRIMARY: ['Surabaya', 'Jakarta', 'Sidoarjo', 'Gresik'],
  SECONDARY: ['Jawa Timur', 'Jawa Tengah', 'Jawa Barat'],
  NATIONWIDE: true,
} as const;

// Company benefits
export const COMPANY_BENEFITS = {
  QUALITY: 'Produk berkualitas bersertifikat SNI',
  SERVICE: 'Pelayanan terpercaya dan profesional',
  TRANSACTION: 'Transaksi aman dan mudah',
  PRICING: 'Harga distributor kompetitif',
  DELIVERY: 'Gratis ongkir area tertentu',
  ONLINE: 'Pembelian online via website & WhatsApp',
} as const;