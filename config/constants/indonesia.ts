// Indonesian-specific constants (Updated 2024/2025)

// Province interface
interface Province {
  id: string;
  name: string;
}

// Provinces type
type Provinces = {
  [key: string]: Province;
};

// Phone format interface
interface PhoneFormat {
  COUNTRY_CODE: string;
  MOBILE_PREFIXES: string[];
  LANDLINE_AREA_CODES: {
    [key: string]: string;
  };
}

// Document format structure interface
interface DocumentFormatStructure {
  PROVINCE: [number, number];
  CITY: [number, number];
  DISTRICT: [number, number];
  BIRTH_DATE: [number, number];
  SEQUENCE: [number, number];
}

// KTP format interface
interface KTPFormat {
  LENGTH: number;
  PATTERN: RegExp;
  STRUCTURE: DocumentFormatStructure;
  EXAMPLE: string;
}

// NPWP format structure interface
interface NPWPFormatStructure {
  TAXPAYER_ID: [number, number];
  CHECK_DIGIT: [number, number];
  TAX_OFFICE: [number, number];
  REGISTRATION: [number, number];
}

// NPWP format interface
interface NPWPFormat {
  LENGTH: number;
  PATTERN: RegExp;
  DISPLAY_FORMAT: string;
  STRUCTURE: NPWPFormatStructure;
  EXAMPLE: string;
}

// Currency interface
interface Currency {
  CODE: string;
  SYMBOL: string;
  NAME: string;
  DECIMAL_PLACES: number;
  THOUSAND_SEPARATOR: string;
  DECIMAL_SEPARATOR: string;
}

// Tax rate group interface
interface TaxRateGroup {
  [key: string]: number;
}

// Tax rates interface
interface TaxRates {
  PPN: TaxRateGroup;
  PPH_22: TaxRateGroup;
  PPH_23: TaxRateGroup;
  MATERAI: {
    THRESHOLD: number;
    AMOUNT: number;
  };
}

// Bank interface
interface Bank {
  code: string;
  name: string;
}

// Banks type
type Banks = {
  [key: string]: Bank;
};

// Shipping provider interface
interface ShippingProvider {
  id: string;
  name: string;
}

// Shipping providers interface
interface ShippingProviders {
  HEAVY_CARGO: ShippingProvider[];
  STANDARD: ShippingProvider[];
  INTERNAL: ShippingProvider;
}

// Working days interface
interface WorkingDays {
  WEEKDAYS: string[];
  SATURDAY: string;
  SUNDAY: string;
}

// Holiday interface
interface Holiday {
  date: string;
  name: string;
}

// Units interface
interface Units {
  WEIGHT: {
    [key: string]: string;
  };
  LENGTH: {
    [key: string]: string;
  };
  AREA: {
    [key: string]: string;
  };
  VOLUME: {
    [key: string]: string;
  };
}

// Product naming interface
interface ProductNaming {
  PREFIXES: {
    [key: string]: string;
  };
  SUFFIXES: {
    [key: string]: string;
  };
}

// E-invoicing interface
interface EInvoicing {
  REQUIRED: boolean;
  SYSTEM: string;
  MANDATORY_FOR: string;
}

// Export constants with proper types
export const PROVINCES: Provinces = {
  'DKI_JAKARTA': { id: '31', name: 'DKI Jakarta' },
  'JAWA_BARAT': { id: '32', name: 'Jawa Barat' },
  'JAWA_TENGAH': { id: '33', name: 'Jawa Tengah' },
  'DI_YOGYAKARTA': { id: '34', name: 'DI Yogyakarta' },
  'JAWA_TIMUR': { id: '35', name: 'Jawa Timur' },
  'BANTEN': { id: '36', name: 'Banten' },
  'BALI': { id: '51', name: 'Bali' },
  'NTB': { id: '52', name: 'Nusa Tenggara Barat' },
  'NTT': { id: '53', name: 'Nusa Tenggara Timur' },
  'KALBAR': { id: '61', name: 'Kalimantan Barat' },
  'KALTENG': { id: '62', name: 'Kalimantan Tengah' },
  'KALSEL': { id: '63', name: 'Kalimantan Selatan' },
  'KALTIM': { id: '64', name: 'Kalimantan Timur' },
  'KALTARA': { id: '65', name: 'Kalimantan Utara' },
  'SULUT': { id: '71', name: 'Sulawesi Utara' },
  'SULTENG': { id: '72', name: 'Sulawesi Tengah' },
  'SULSEL': { id: '73', name: 'Sulawesi Selatan' },
  'SULTRA': { id: '74', name: 'Sulawesi Tenggara' },
  'GORONTALO': { id: '75', name: 'Gorontalo' },
  'SULBAR': { id: '76', name: 'Sulawesi Barat' },
  'MALUKU': { id: '81', name: 'Maluku' },
  'MALUT': { id: '82', name: 'Maluku Utara' },
  'PAPUA_BARAT': { id: '91', name: 'Papua Barat' },
  'PAPUA': { id: '94', name: 'Papua' },
  'SUMUT': { id: '12', name: 'Sumatera Utara' },
  'SUMBAR': { id: '13', name: 'Sumatera Barat' },
  'RIAU': { id: '14', name: 'Riau' },
  'JAMBI': { id: '15', name: 'Jambi' },
  'SUMSEL': { id: '16', name: 'Sumatera Selatan' },
  'BENGKULU': { id: '17', name: 'Bengkulu' },
  'LAMPUNG': { id: '18', name: 'Lampung' },
  'BABEL': { id: '19', name: 'Kepulauan Bangka Belitung' },
  'KEPRI': { id: '21', name: 'Kepulauan Riau' },
  'ACEH': { id: '11', name: 'Aceh' },
};

// Major islands for logistics
export const ISLANDS = {
  JAWA: 'Jawa',
  SUMATRA: 'Sumatra',
  KALIMANTAN: 'Kalimantan',
  SULAWESI: 'Sulawesi',
  PAPUA: 'Papua',
  BALI_NUSRA: 'Bali & Nusa Tenggara',
  MALUKU: 'Maluku',
} as const;

export const PHONE_FORMAT: PhoneFormat = {
  COUNTRY_CODE: '+62',
  MOBILE_PREFIXES: ['811', '812', '813', '815', '816', '817', '818', '819', '821', '822', '823', '851', '852', '853', '855', '856', '857', '858', '859'],
  LANDLINE_AREA_CODES: {
    JAKARTA: '21',
    SURABAYA: '31',
    BANDUNG: '22',
    MEDAN: '61',
    SEMARANG: '24',
    MAKASSAR: '411',
    DENPASAR: '361',
    PALEMBANG: '711',
    BALIKPAPAN: '542',
    YOGYAKARTA: '274',
  },
};

export const KTP_FORMAT: KTPFormat = {
  LENGTH: 16,
  PATTERN: /^\d{16}$/,
  STRUCTURE: {
    PROVINCE: [0, 2],
    CITY: [2, 4],
    DISTRICT: [4, 6],
    BIRTH_DATE: [6, 12], // DDMMYY format
    SEQUENCE: [12, 16],
  },
  EXAMPLE: '3171051212900001',
};

export const NPWP_FORMAT: NPWPFormat = {
  LENGTH: 15,
  PATTERN: /^\d{15}$/,
  DISPLAY_FORMAT: 'XX.XXX.XXX.X-XXX.XXX',
  STRUCTURE: {
    TAXPAYER_ID: [0, 9],
    CHECK_DIGIT: [9, 10],
    TAX_OFFICE: [10, 13],
    REGISTRATION: [13, 15],
  },
  EXAMPLE: '01.234.567.8-901.000',
};

export const CURRENCY: Currency = {
  CODE: 'IDR',
  SYMBOL: 'Rp',
  NAME: 'Rupiah',
  DECIMAL_PLACES: 0,
  THOUSAND_SEPARATOR: '.',
  DECIMAL_SEPARATOR: ',',
};

export const TAX_RATES: TaxRates = {
  PPN: {
    STANDARD: 11, // Standard VAT rate as of 2025
    LUXURY: 12, // Luxury goods VAT rate from Jan 2025
    EXPORT: 0, // Export zero-rated
  },
  PPH_22: {
    IMPORT_REGISTERED: 2.5, // For registered importers
    IMPORT_UNREGISTERED: 7.5, // For unregistered importers
    STEEL_PRODUCTS: 0.3, // Specific rate for steel products
  },
  PPH_23: {
    SERVICES: 2, // Most services
    DIVIDENDS: 15, // Dividends, royalties, interest
  },
  MATERAI: {
    THRESHOLD: 5000000, // 5 million IDR
    AMOUNT: 10000, // 10,000 IDR stamp duty
  },
};

export const BANKS: Banks = {
  BCA: { code: '014', name: 'Bank Central Asia' },
  MANDIRI: { code: '008', name: 'Bank Mandiri' },
  BNI: { code: '009', name: 'Bank Negara Indonesia' },
  BRI: { code: '002', name: 'Bank Rakyat Indonesia' },
  CIMB: { code: '022', name: 'CIMB Niaga' },
  DANAMON: { code: '011', name: 'Bank Danamon' },
  PERMATA: { code: '013', name: 'Bank Permata' },
  PANIN: { code: '019', name: 'Bank Panin' },
  MAYBANK: { code: '016', name: 'Maybank' },
  OCBC: { code: '028', name: 'Bank OCBC NISP' },
};

export const SHIPPING_PROVIDERS: ShippingProviders = {
  // Heavy cargo specialists
  HEAVY_CARGO: [
    { id: 'samudera', name: 'Samudera Indonesia' },
    { id: 'meratus', name: 'Meratus Line' },
    { id: 'tangguh-samudera', name: 'PT Tangguh Samudera Jaya' },
    { id: 'lautan-lestari', name: 'PT Lautan Lestari Abadi' },
    { id: 'kamadjaja', name: 'Kamadjaja Logistics' },
    { id: 'jas', name: 'JAS Worldwide Indonesia' },
    { id: 'agility', name: 'Agility Logistics' },
  ],
  // Standard couriers (for samples/documents)
  STANDARD: [
    { id: 'jne', name: 'JNE' },
    { id: 'tiki', name: 'TIKI' },
    { id: 'sicepat', name: 'SiCepat' },
    { id: 'jnt', name: 'J&T Express' },
    { id: 'anteraja', name: 'AnterAja' },
  ],
  // Internal fleet
  INTERNAL: { id: 'internal', name: 'Armada Sendiri SMS Perkasa' },
};

export const WORKING_DAYS: WorkingDays = {
  WEEKDAYS: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
  SATURDAY: 'Sabtu',
  SUNDAY: 'Minggu',
};

export const NATIONAL_HOLIDAYS_2024: Holiday[] = [
  { date: '2024-01-01', name: 'Tahun Baru 2024' },
  { date: '2024-02-10', name: 'Tahun Baru Imlek 2575' },
  { date: '2024-03-11', name: 'Hari Raya Nyepi Tahun Baru Saka 1946' },
  { date: '2024-03-29', name: 'Wafat Isa Al Masih' },
  { date: '2024-04-10', name: 'Hari Raya Idul Fitri 1445 H' },
  { date: '2024-04-11', name: 'Hari Raya Idul Fitri 1445 H' },
  { date: '2024-05-01', name: 'Hari Buruh Internasional' },
  { date: '2024-05-09', name: 'Kenaikan Isa Al Masih' },
  { date: '2024-05-23', name: 'Hari Raya Waisak 2568' },
  { date: '2024-06-01', name: 'Hari Lahir Pancasila' },
  { date: '2024-06-17', name: 'Hari Raya Idul Adha 1445 H' },
  { date: '2024-07-07', name: 'Tahun Baru Islam 1446 H' },
  { date: '2024-08-17', name: 'Hari Kemerdekaan RI' },
  { date: '2024-09-15', name: 'Maulid Nabi Muhammad SAW 1446 H' },
  { date: '2024-12-25', name: 'Hari Raya Natal' },
];

export const NATIONAL_HOLIDAYS_2025: Holiday[] = [
  { date: '2025-01-01', name: 'Tahun Baru 2025' },
  { date: '2025-01-29', name: 'Tahun Baru Imlek 2576' },
  { date: '2025-03-29', name: 'Hari Raya Nyepi Tahun Baru Saka 1947' },
  { date: '2025-03-30', name: 'Hari Raya Idul Fitri 1446 H' },
  { date: '2025-03-31', name: 'Hari Raya Idul Fitri 1446 H' },
  { date: '2025-04-18', name: 'Wafat Isa Al Masih' },
  { date: '2025-05-01', name: 'Hari Buruh Internasional' },
  { date: '2025-05-29', name: 'Kenaikan Isa Al Masih' },
  { date: '2025-06-01', name: 'Hari Lahir Pancasila' },
  { date: '2025-08-17', name: 'Hari Kemerdekaan RI' },
  { date: '2025-12-25', name: 'Hari Raya Natal' },
  // Note: Islamic holiday dates may shift based on moon sighting
];

export const UNITS: Units = {
  WEIGHT: {
    KG: 'kg',
    TON: 'ton',
    KUINTAL: 'kuintal', // 100 kg
  },
  LENGTH: {
    MM: 'mm',
    CM: 'cm',
    M: 'meter',
    BATANG: 'batang', // rod/piece
    LONJOR: 'lonjor', // bar
  },
  AREA: {
    M2: 'm²',
    LEMBAR: 'lembar', // sheet
    ROLL: 'roll',
  },
  VOLUME: {
    M3: 'm³',
    KUBIK: 'kubik',
  },
};

export const PRODUCT_NAMING: ProductNaming = {
  PREFIXES: {
    BESI: 'Besi',
    BAJA: 'Baja',
    PLAT: 'Plat',
    PIPA: 'Pipa',
    KAWAT: 'Kawat',
  },
  SUFFIXES: {
    POLOS: 'Polos',
    ULIR: 'Ulir',
    GALVANIS: 'Galvanis',
    HOLLOW: 'Hollow',
    RINGAN: 'Ringan',
  },
};

export const E_INVOICING: EInvoicing = {
  REQUIRED: true,
  SYSTEM: 'e-Faktur',
  MANDATORY_FOR: 'PKP (Pengusaha Kena Pajak)',
};