import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/dental-crowns' },
  title: 'Dental Crowns in Palo Alto, CA | Same-Day CEREC',
  description: 'Porcelain dental crowns in Palo Alto, CA. CEREC same-day crowns available. Restores broken, cracked or decayed teeth. Dr. James Ho. Call (650) 324-4900.',
  openGraph: {
    title: 'Dental Crowns in Palo Alto, CA | Same-Day CEREC',
    description: 'Porcelain dental crowns in Palo Alto, CA. CEREC same-day crowns available. Restores broken, cracked or decayed teeth. Dr. James Ho. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/dental-crowns',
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
