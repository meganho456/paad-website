import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/braces-for-children' },
  title: "Children's Braces in Palo Alto, CA | Palo Alto Advanced Dentists",
  description: 'Orthodontic treatment for children and teens in Palo Alto, CA. Early intervention, phase 1 treatment, and traditional braces. Call (650) 324-4900.',
  openGraph: {
    title: 'Children\'s Braces in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Orthodontic treatment for children and teens in Palo Alto, CA. Early intervention, phase 1 treatment, and traditional braces. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/braces-for-children',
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
