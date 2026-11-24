import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/bone-grafting' },
  title: 'Bone Grafting in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Dental bone grafting in Palo Alto, CA: socket preservation, sinus lifts, and ridge augmentation for dental implants. Call (650) 324-4900.',
  openGraph: {
    title: 'Bone Grafting in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Dental bone grafting in Palo Alto, CA: socket preservation, sinus lifts, and ridge augmentation for dental implants. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/bone-grafting',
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
