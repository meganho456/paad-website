import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us & Request an Appointment',
  description:
    'Book a complimentary consultation at Palo Alto Advanced Dentists. Call (650) 324-4900 or fill out our online form. We respond within one business hour.',
  alternates: {
    canonical: 'https://www.paloaltoadvanceddentists.com/contact',
  },
  openGraph: {
    title: 'Request an Appointment | Palo Alto Advanced Dentists',
    description:
      'Book a complimentary consultation online or call (650) 324-4900. Open Mon–Sat 9am–6pm at 4191 El Camino Real, Palo Alto.',
    url: 'https://www.paloaltoadvanceddentists.com/contact',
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

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
