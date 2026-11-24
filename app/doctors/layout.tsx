import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Dentists in Palo Alto',
  description:
    'Meet the dental team at Palo Alto Advanced Dentists, led by Harvard-trained Dr. James Ho. Multilingual care in English, Spanish, Chinese, Korean, and Persian.',
  alternates: {
    canonical: 'https://www.paloaltoadvanceddentists.com/doctors',
  },
  openGraph: {
    title: 'Meet Our Doctors | Palo Alto Advanced Dentists',
    description:
      'Led by Harvard-trained Dr. James Ho, our multilingual team of dentists delivers comprehensive care in English, Spanish, Chinese, Korean, and Persian.',
    url: 'https://www.paloaltoadvanceddentists.com/doctors',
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

export default function DoctorsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
