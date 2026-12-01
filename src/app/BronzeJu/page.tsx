import type { Metadata } from 'next';
import BronzeJuLanding from '@/components/bronzeju/BronzeJuLanding';

export const metadata: Metadata = {
  title: 'Bronze da Jú | Bronzeamento Natural, Cabine em 20 Minutos & Banho de Lua no Jardim Ingá',
  description:
    'Você bronzeada em 20 minutos, em qualquer estação do ano! Bronzeamento Natural no Sol (R$ 80), Masculino (R$ 100), Cabine (R$ 120) e Cabine com Banho de Lua (R$ 150) no Jardim Ingá. Agende pelo WhatsApp (61) 99530-5970.',
  alternates: {
    canonical: 'https://domino-automate.com.br/BronzeJu',
  },
  openGraph: {
    title: 'Bronze da Jú | Você Bronzeada em 20 Minutos, em Qualquer Estação do Ano',
    description:
      'Bronzeamento Natural no Sol (R$ 80), Masculino (R$ 100), Cabine em 20 min (R$ 120) e Cabine com Banho de Lua (R$ 150). Jardim Ingá — WhatsApp (61) 99530-5970.',
    url: 'https://domino-automate.com.br/BronzeJu',
    siteName: 'Bronze da Jú | Domino Automate',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: '/bronze-ju-assets/hero-bronze-lounge.jpg',
        width: 1200,
        height: 900,
        alt: 'Bronze da Jú — Espaço de Bronzeamento Natural e Cabine no Jardim Ingá',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bronze da Jú | Bronzeamento Natural & Cabine em 20 Minutos',
    description:
      'Bronze Natural (R$ 80), Masculino (R$ 100), Cabine (R$ 120) e Cabine + Banho de Lua (R$ 150) no Jardim Ingá.',
    images: ['/bronze-ju-assets/hero-bronze-lounge.jpg'],
  },
};

export default function BronzeJuPage() {
  return <BronzeJuLanding />;
}
