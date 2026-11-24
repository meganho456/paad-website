import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for Palo Alto Advanced Dentists — how we collect, use, and protect your personal information, and your rights under California and federal law.',
  alternates: {
    canonical: 'https://www.paloaltoadvanceddentists.com/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | Palo Alto Advanced Dentists',
    description:
      'How Palo Alto Advanced Dentists collects, uses, and protects your personal information.',
    url: 'https://www.paloaltoadvanceddentists.com/privacy',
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
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
