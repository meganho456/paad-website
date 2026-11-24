import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/tmj-treatment' },
  title: 'TMJ Treatment in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'TMJ disorder treatment in Palo Alto, CA. Jaw pain, clicking, headaches and bite issues treated with splints, Botox, and occlusal therapy. Call (650) 324-4900.',
  openGraph: {
    title: 'TMJ Treatment in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'TMJ disorder treatment in Palo Alto, CA. Jaw pain, clicking, headaches and bite issues treated with splints, Botox, and occlusal therapy. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/tmj-treatment',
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
