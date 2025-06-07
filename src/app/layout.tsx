import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { COMPANY } from '@config/constants/company'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: `${COMPANY.NAME} - ${COMPANY.TAGLINE}`,
  description: 'Platform B2B terpercaya untuk produk baja dan material bangunan di Indonesia. Distributor resmi dengan harga kompetitif dan pengiriman cepat.',
  keywords: 'baja, material bangunan, distributor baja, B2B, Surabaya, Indonesia',
  authors: [{ name: COMPANY.FULL_NAME }],
  creator: COMPANY.NAME,
  publisher: COMPANY.NAME,
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://www.smsperkasa.com',
    siteName: COMPANY.NAME,
    title: `${COMPANY.NAME} - ${COMPANY.TAGLINE}`,
    description: 'Platform B2B terpercaya untuk produk baja dan material bangunan di Indonesia',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  )
}