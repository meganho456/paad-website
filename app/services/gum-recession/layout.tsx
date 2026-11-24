import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/gum-recession' },
  title: 'Gum Recession Treatment in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Treat receding gums in Palo Alto, CA with minimally invasive PINHOLE Surgery or gum grafting. Certified specialist Dr. James Ho. Call (650) 324-4900.',
  openGraph: {
    title: 'Gum Recession Treatment in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Treat receding gums in Palo Alto, CA with minimally invasive PINHOLE Surgery or gum grafting. Certified specialist Dr. James Ho. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/gum-recession',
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
