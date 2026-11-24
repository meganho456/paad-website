import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'New Patients',
  description:
    'New to Palo Alto Advanced Dentists? Learn what to expect, download new patient forms, check insurance coverage, and find answers to common questions.',
  alternates: {
    canonical: 'https://www.paloaltoadvanceddentists.com/patients',
  },
  openGraph: {
    title: 'New Patients | Palo Alto Advanced Dentists',
    description:
      'Everything new patients need: forms, insurance info, what to expect, and FAQs. Book your first visit at (650) 324-4900.',
    url: 'https://www.paloaltoadvanceddentists.com/patients',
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

export default function PatientsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
