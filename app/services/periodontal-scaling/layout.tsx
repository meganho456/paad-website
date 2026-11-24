import type { Metadata } from 'next'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.paloaltoadvanceddentists.com/services/periodontal-scaling' },
  title: 'Periodontal Scaling & Root Planing in Palo Alto, CA',
  description: 'Deep cleaning — scaling and root planing — for gum disease treatment in Palo Alto, CA. Non-surgical periodontal therapy. Call (650) 324-4900.',
  openGraph: {
    title: 'Periodontal Scaling & Root Planing in Palo Alto, CA',
    description: 'Deep cleaning — scaling and root planing — for gum disease treatment in Palo Alto, CA. Non-surgical periodontal therapy. Call (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/services/periodontal-scaling',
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
