import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dental Services in Palo Alto',
  description:
    'Dental services in Palo Alto: same-day implants, Invisalign Elite, veneers, whitening, PINHOLE gum surgery, root canals & cleanings — all under one roof.',
  keywords: [
    'same day implants palo alto',
    'invisalign elite palo alto',
    'porcelain veneers silicon valley',
    'pinhole gum surgery',
    'root canal palo alto',
    'teeth whitening palo alto',
    'dental services bay area',
  ],
  openGraph: {
    title: 'Dental Services | Palo Alto Advanced Dentists',
    description:
      'Same-day implants, Invisalign Elite, veneers, PINHOLE surgery, root canals & preventive care — all at one Palo Alto practice.',
    url: 'https://www.paloaltoadvanceddentists.com/services',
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

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
