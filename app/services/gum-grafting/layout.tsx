import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/gum-grafting' },
  title: 'Gum Grafting in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Connective tissue and free gingival gum grafts in Palo Alto, CA. Covers exposed roots, reduces sensitivity, and prevents further recession. Call (650) 324-4900.',
  openGraph: {
    title: 'Gum Grafting in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Connective tissue and free gingival gum grafts in Palo Alto, CA. Covers exposed roots, reduces sensitivity, and prevents further recession. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/gum-grafting',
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
