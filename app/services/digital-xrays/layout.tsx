import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/digital-xrays' },
  title: 'Digital Dental X-Rays in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Low-radiation digital X-rays at Palo Alto Advanced Dentists. 90% less radiation than traditional film. Instant images for faster diagnosis. Call (650) 324-4900.',
  openGraph: {
    title: 'Digital Dental X-Rays in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Low-radiation digital X-rays at Palo Alto Advanced Dentists. 90% less radiation than traditional film. Instant images for faster diagnosis. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/digital-xrays',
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
