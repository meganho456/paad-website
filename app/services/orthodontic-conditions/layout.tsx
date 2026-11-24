import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/orthodontic-conditions' },
  title: 'Orthodontic Conditions We Treat in Palo Alto, CA',
  description: 'Overbite, underbite, crossbite, crowding, gaps — orthodontic conditions treated with Invisalign and braces at Palo Alto Advanced Dentists. Call (650) 324-4900.',
  openGraph: {
    title: 'Orthodontic Conditions We Treat in Palo Alto, CA',
    description: 'Overbite, underbite, crossbite, crowding, gaps — orthodontic conditions treated with Invisalign and braces at Palo Alto Advanced Dentists. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/orthodontic-conditions',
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
