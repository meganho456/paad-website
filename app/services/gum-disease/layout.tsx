import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/gum-disease' },
  title: 'Gum Disease Treatment in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Expert gum disease treatment in Palo Alto, CA. Scaling, root planing, laser therapy and maintenance for gingivitis and periodontitis. Call (650) 324-4900.',
  openGraph: {
    title: 'Gum Disease Treatment in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Expert gum disease treatment in Palo Alto, CA. Scaling, root planing, laser therapy and maintenance for gingivitis and periodontitis. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/gum-disease',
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
