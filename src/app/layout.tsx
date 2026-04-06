import type { Metadata } from 'next'
import './globals.css'
import { FormProvider } from '@/context/FormContext'
import StructuredData from '@/components/StructuredData'

export const metadata: Metadata = {
  title: 'Caffeine Nirvana — Single-Estate Specialty Coffee From Origin',
  description: 'Zoya Estate, Chikmagalur. Direct-export specialty green coffee. Traceable, transparent, and award-winning. Ernesto Illy International Coffee Award 2020.',
  keywords: 'specialty coffee, green coffee, single estate, Chikmagalur, India, direct export, Zoya Estate',
  icons: {
    icon: '/logo/Artboard_22_bg_removed.png.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo/Artboard_22_bg_removed.png.png" type="image/png" />
        <StructuredData />
      </head>
      <body>
        <FormProvider>
          {children}
        </FormProvider>
      </body>
    </html>
  )
}
