import type { Metadata } from 'next'
import { SpeedInsights } from '@vercel/speed-insights/next'

export const metadata: Metadata = {
  title: 'Professional Technical Hub | Rafael Tozato',
  description: 'Hub profissional de Rafael Ornelas Tozato com projetos em engenharia, qualidade, dados e inteligência artificial.',
  metadataBase: new URL('https://rafael-tozato-hub.vercel.app'),
  openGraph: {
    title: 'Professional Technical Hub | Rafael Tozato',
    description: 'Hub profissional de Rafael Ornelas Tozato com projetos em engenharia, qualidade, dados e inteligência artificial.',
    url: 'https://rafael-tozato-hub.vercel.app',
    images: [
      {
        url: '/Banner_Hub.gif',
        width: 640,
        height: 360,
        alt: 'Professional Technical Hub - Engenharia de Software, Governança, BI e IA',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Technical Hub | Rafael Tozato',
    description: 'Hub profissional de Rafael Ornelas Tozato com projetos em engenharia, qualidade, dados e inteligência artificial.',
    images: ['/Banner_Hub.gif'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
