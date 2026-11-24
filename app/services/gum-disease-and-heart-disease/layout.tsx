import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/gum-disease-and-heart-disease' },
  title: 'Gum Disease & Heart Disease in Palo Alto, CA',
  description: 'Research linking periodontal disease and heart disease, explained by Palo Alto Advanced Dentists. Call (650) 324-4900.',
  openGraph: {
    title: 'Gum Disease & Heart Disease in Palo Alto, CA',
    description: 'Research linking periodontal disease and heart disease, explained by Palo Alto Advanced Dentists. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/gum-disease-and-heart-disease',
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
