import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/crown-lengthening' },
  title: 'Crown Lengthening in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Crown lengthening surgery in Palo Alto, CA. Exposes more tooth structure for crown placement or corrects a gummy smile. Dr. James Ho. Call (650) 324-4900.',
  openGraph: {
    title: 'Crown Lengthening in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Crown lengthening surgery in Palo Alto, CA. Exposes more tooth structure for crown placement or corrects a gummy smile. Dr. James Ho. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/crown-lengthening',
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
