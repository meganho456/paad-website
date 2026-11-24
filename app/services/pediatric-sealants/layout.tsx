import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/pediatric-sealants' },
  title: 'Dental Sealants for Children in Palo Alto, CA',
  description: 'Protective dental sealants for children in Palo Alto, CA. Prevents cavities in back teeth by up to 80%. Quick and painless. Call (650) 324-4900.',
  openGraph: {
    title: 'Dental Sealants for Children in Palo Alto, CA',
    description: 'Protective dental sealants for children in Palo Alto, CA. Prevents cavities in back teeth by up to 80%. Quick and painless. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/pediatric-sealants',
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
