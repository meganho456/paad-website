import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/porcelain-veneers' },
  title: 'Porcelain Veneers in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Custom porcelain veneers in Palo Alto, CA. Transform chips, stains, gaps and misshapen teeth into a radiant smile. Digital design preview. Call (650) 324-4900.',
  openGraph: {
    title: 'Porcelain Veneers in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Custom porcelain veneers in Palo Alto, CA. Transform chips, stains, gaps and misshapen teeth into a radiant smile. Digital design preview. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/porcelain-veneers',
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
