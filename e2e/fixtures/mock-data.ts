/**
 * Mock data fixtures for E2E tests
 */

export const mockProducts = {
  structural: [
    {
      id: 'prod-1',
      sku: 'HB-100-6-8',
      name: 'Baja H-Beam 100',
      category: 'Baja Struktural',
      price: 12500000,
      unit: 'batang',
      specs: {
        size: 'H100 x 100 x 6 x 8 mm',
        length: '12m',
        weight: '17.2 kg/m',
        standard: 'JIS G3101 SS400',
      },
      stock: 150,
      minOrder: 5,
      image: '/images/products/h-beam-100.jpg',
    },
    {
      id: 'prod-2',
      sku: 'HB-150-7-10',
      name: 'Baja H-Beam 150',
      category: 'Baja Struktural',
      price: 18750000,
      unit: 'batang',
      specs: {
        size: 'H150 x 150 x 7 x 10 mm',
        length: '12m',
        weight: '31.5 kg/m',
        standard: 'JIS G3101 SS400',
      },
      stock: 120,
      minOrder: 5,
      image: '/images/products/h-beam-150.jpg',
    },
  ],
  plates: [
    {
      id: 'prod-3',
      sku: 'PL-10-1500',
      name: 'Plat Baja SS400 10mm',
      category: 'Plat Baja',
      price: 8750000,
      unit: 'lembar',
      specs: {
        thickness: '10mm',
        width: '1500mm',
        length: '6000mm',
        weight: '706.5 kg/lembar',
        standard: 'JIS G3101 SS400',
      },
      stock: 85,
      minOrder: 2,
      image: '/images/products/plate-10mm.jpg',
    },
  ],
};

export const mockCategories = [
  {
    id: 'cat-1',
    name: 'Baja Struktural',
    slug: 'baja-struktural',
    description: 'Berbagai jenis baja profil untuk konstruksi',
    productCount: 45,
    image: '/images/categories/structural-steel.jpg',
  },
  {
    id: 'cat-2',
    name: 'Plat Baja',
    slug: 'plat-baja',
    description: 'Plat baja berbagai ketebalan untuk aplikasi umum',
    productCount: 32,
    image: '/images/categories/steel-plates.jpg',
  },
  {
    id: 'cat-3',
    name: 'Pipa Baja',
    slug: 'pipa-baja',
    description: 'Pipa baja seamless dan welded untuk berbagai kebutuhan',
    productCount: 28,
    image: '/images/categories/steel-pipes.jpg',
  },
  {
    id: 'cat-4',
    name: 'Besi Beton',
    slug: 'besi-beton',
    description: 'Besi beton polos dan ulir standar SNI',
    productCount: 18,
    image: '/images/categories/rebar.jpg',
  },
];

export const mockCompanyInfo = {
  name: 'PT SMS Perkasa',
  tagline: 'Solusi Terpercaya untuk Kebutuhan Baja Anda',
  description: 'Distributor baja terkemuka di Indonesia dengan pengalaman lebih dari 25 tahun',
  established: 1998,
  employees: 150,
  warehouses: 3,
  address: {
    street: 'Jl. Industri No. 123',
    district: 'Cikarang Barat',
    city: 'Bekasi',
    province: 'Jawa Barat',
    postalCode: '17530',
    country: 'Indonesia',
  },
  contact: {
    phone: '+62 21 8900 1234',
    fax: '+62 21 8900 1235',
    whatsapp: '+62 812 3456 7890',
    email: 'sales@smsperkasa.co.id',
    website: 'www.smsperkasa.co.id',
  },
  businessHours: {
    weekdays: '08:00 - 17:00 WIB',
    saturday: '08:00 - 12:00 WIB',
    sunday: 'Tutup',
  },
  certifications: [
    {
      name: 'ISO 9001:2015',
      issuer: 'SGS Indonesia',
      validUntil: '2026-12-31',
    },
    {
      name: 'SNI 07-2054-2006',
      issuer: 'Badan Standardisasi Nasional',
      validUntil: '2025-06-30',
    },
  ],
  clients: {
    total: 500,
    industries: ['Konstruksi', 'Manufaktur', 'Infrastruktur', 'Energi'],
  },
};