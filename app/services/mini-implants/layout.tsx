import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/mini-implants' },
  title: 'Mini Dental Implants in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Mini dental implants in Palo Alto, CA. Smaller, less invasive, and lower cost. Ideal for stabilizing dentures or replacing small teeth. Call (650) 324-4900.',
  openGraph: {
    title: 'Mini Dental Implants in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Mini dental implants in Palo Alto, CA. Smaller, less invasive, and lower cost. Ideal for stabilizing dentures or replacing small teeth. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/mini-implants',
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
