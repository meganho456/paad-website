import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/dentures' },
  title: 'Dentures & Partial Dentures in Palo Alto, CA',
  description: 'Custom full and partial dentures in Palo Alto, CA. Comfortable fit, natural appearance, and implant-supported options. Dr. James Ho. Call (650) 324-4900.',
  openGraph: {
    title: 'Dentures & Partial Dentures in Palo Alto, CA',
    description: 'Custom full and partial dentures in Palo Alto, CA. Comfortable fit, natural appearance, and implant-supported options. Dr. James Ho. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/dentures',
    type: 'website',
    images: [
      {
        url: '/palo alto logo.png',
        width: 1600,
        height: 900,
        alt: 'Palo Alto Advanced Dentists',
      },
    ],
  },
}
export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</> }
