import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'PPO Dentist Palo Alto & Mountain View',
  description:
    'Now welcoming new PPO patients near San Antonio Center. Palo Alto Advanced Dentists verifies Delta Dental, Cigna, MetLife, Aetna and Guardian PPO coverage. Open Mon–Sat 9am–6pm.',
  alternates: {
    canonical:
      'https://www.paloaltoadvanceddentists.com/ppo-dentist-palo-alto-mountain-view',
  },
  openGraph: {
    title: 'PPO Dentist Palo Alto & Mountain View | Palo Alto Advanced Dentists',
    description:
      'Switching dentists? Established care on El Camino Real, PPO benefits verified before treatment, Saturday appointments, and easy records transfer.',
    url: 'https://www.paloaltoadvanceddentists.com/ppo-dentist-palo-alto-mountain-view',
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

export default function PpoDentistLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
