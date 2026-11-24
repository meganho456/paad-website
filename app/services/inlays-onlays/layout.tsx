import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/inlays-onlays' },
  title: 'Dental Inlays & Onlays in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Porcelain inlays and onlays in Palo Alto, CA — conservative restorations for teeth too damaged for fillings but not needing full crowns. Call (650) 324-4900.',
  openGraph: {
    title: 'Dental Inlays & Onlays in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Porcelain inlays and onlays in Palo Alto, CA — conservative restorations for teeth too damaged for fillings but not needing full crowns. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/inlays-onlays',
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
