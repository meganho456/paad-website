import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/braces' },
  title: 'Braces in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Traditional and clear braces in Palo Alto, CA. Orthodontic treatment for teens and adults. Also see Invisalign Elite Provider. Call (650) 324-4900.',
  openGraph: {
    title: 'Braces in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Traditional and clear braces in Palo Alto, CA. Orthodontic treatment for teens and adults. Also see Invisalign Elite Provider. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/braces',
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
