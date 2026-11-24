import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Advanced Dental Technology in Palo Alto',
  description:
    'Palo Alto Advanced Dentists uses 3D imaging, digital X-rays, CEREC same-day crowns, and laser dentistry for precise, comfortable care in Palo Alto, CA.',
  alternates: {
    canonical: 'https://www.paloaltoadvanceddentists.com/practice',
  },
  openGraph: {
    title: 'Our Technology & Practice | Palo Alto Advanced Dentists',
    description:
      'State-of-the-art dental technology in Palo Alto: 3D imaging, CEREC crowns, laser dentistry, and digital X-rays for precise, comfortable treatment.',
    url: 'https://www.paloaltoadvanceddentists.com/practice',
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

export default function PracticeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
