'use client'

import Navigation, { PAGE_NAV_ITEMS } from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useFormContext } from '@/context/FormContext'

export default function PagesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { openSourceForm } = useFormContext()

  return (
    <>
      <Navigation onSourceClick={openSourceForm} navItems={PAGE_NAV_ITEMS} />
      {children}
      <Footer />
    </>
  )
}
