import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Professional Technical Hub',
  description: 'Hub central e ecossistema web de aplicações de Rafael Ornelas Tozato.',
  metadataBase: new URL('https://rafael-tozato-hub.vercel.app'),
  openGraph: {
    title: 'Professional Technical Hub',
    description: 'Hub central e ecossistema web de aplicações de Rafael Ornelas Tozato.',
    url: 'https://rafael-tozato-hub.vercel.app',
    images: [
      {
        url: '/Banner_Hub.gif',
        width: 1200,
        height: 630,
        alt: 'Professional Technical Hub - Engenharia de Software, Governança, BI e IA',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Technical Hub',
    description: 'Hub central e ecossistema web de aplicações de Rafael Ornelas Tozato.',
    images: ['/Banner_Hub.gif'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
