import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/bruxism' },
  title: 'Bruxism & Teeth Grinding Treatment in Palo Alto, CA',
  description: 'Teeth grinding (bruxism) treatment in Palo Alto, CA. Custom night guards, bite correction, and Botox for jaw muscle relaxation. Call (650) 324-4900.',
  openGraph: {
    title: 'Bruxism & Teeth Grinding Treatment in Palo Alto, CA',
    description: 'Teeth grinding (bruxism) treatment in Palo Alto, CA. Custom night guards, bite correction, and Botox for jaw muscle relaxation. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/bruxism',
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
