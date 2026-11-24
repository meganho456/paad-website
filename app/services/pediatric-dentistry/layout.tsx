import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/pediatric-dentistry' },
  title: 'Pediatric Dentistry in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: "Children's dental care in Palo Alto, CA — cleanings, fluoride, sealants, and gentle treatment for kids of all ages. Call (650) 324-4900.",
  openGraph: {
    title: 'Pediatric Dentistry in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Children\'s dental care in Palo Alto, CA — cleanings, fluoride, sealants, and gentle treatment for kids of all ages. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/pediatric-dentistry',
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
