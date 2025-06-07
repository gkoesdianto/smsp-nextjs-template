import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // TypeScript configuration
  typescript: {
    // Set to true to ignore TypeScript errors during build
    ignoreBuildErrors: false,
  },
  
  // ESLint configuration
  eslint: {
    // Run ESLint on these directories during build
    dirs: ['src', 'config'],
  },
  
  // Image optimization
  images: {
    domains: ['smsperkasa.com', 'localhost'],
    formats: ['image/webp'],
  },
  
  // Internationalization
  i18n: {
    locales: ['id', 'en'],
    defaultLocale: 'id',
  },
  
  // Environment variables to expose to the browser
  env: {
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME || 'SMS Perkasa',
    NEXT_PUBLIC_APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
  },
  
  // Webpack configuration
  webpack: (config) => {
    // Add module aliases
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': '/src',
      '@config': '/config',
      '@domains': '/src/domains',
      '@application': '/src/application',
      '@infrastructure': '/src/infrastructure',
      '@presentation': '/src/presentation',
      '@shared': '/src/domains/shared',
    };
    
    return config;
  },
  
  // Redirects
  async redirects() {
    return [
      {
        source: '/products',
        destination: '/produk',
        permanent: true,
      },
      {
        source: '/about',
        destination: '/tentang-kami',
        permanent: true,
      },
    ];
  },
  
  // Headers for security
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

export default nextConfig;