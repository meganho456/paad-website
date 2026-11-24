import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/root-canal' },
  title: 'Root Canal Treatment in Palo Alto, CA | Palo Alto Advanced Dentists',
  description: 'Gentle, same-visit root canal therapy in Palo Alto, CA. Relieve tooth pain and save your natural tooth. Harvard-trained Dr. James Ho. Call (650) 324-4900.',
  openGraph: {
    title: 'Root Canal Treatment in Palo Alto, CA | Palo Alto Advanced Dentists',
    description: 'Gentle, same-visit root canal therapy in Palo Alto, CA. Relieve tooth pain and save your natural tooth. Harvard-trained Dr. James Ho. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/root-canal',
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
