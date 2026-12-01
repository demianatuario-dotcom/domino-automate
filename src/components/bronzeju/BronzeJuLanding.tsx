'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import BronzeJuChat from './BronzeJuChat';
import {
  BRONZE_JU_INFO,
  BRONZE_PROCEDURES,
  GOAL_RECOMMENDATIONS,
  PRE_CARE_STEPS,
  POST_CARE_STEPS,
  BRONZE_FAQS,
  ASSISTANT_QUICK_QUESTIONS,
  buildBronzeJuWhatsappUrl,
} from './bronzeJuData';

function ProcedureIcon({ type, featured }: { type: 'sun' | 'male' | 'cabin' | 'moon'; featured?: boolean }) {
  const strokeColor = featured ? '#061124' : '#F2B705';
  const bgColor = featured ? '#F2B705' : 'rgba(242, 183, 5, 0.14)';

  return (
    <div
      aria-hidden="true"
      style={{
        width: '48px',
        height: '48px',
        borderRadius: '14px',
        backgroundColor: bgColor,
        border: featured ? '1px solid #FFE285' : '1px solid rgba(242, 183, 5, 0.32)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {type === 'sun' && (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      )}
      {type === 'male' && (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="10" cy="14" r="5" />
          <path d="M14 10l6-6" />
          <path d="M15 4h5v5" />
        </svg>
      )}
      {type === 'cabin' && (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="3" width="12" height="18" rx="3" />
          <path d="M10 7v10M14 7v10" />
          <path d="M4 21h16" />
        </svg>
      )}
      {type === 'moon' && (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          <path d="M17 4l.6 1.4L19 6l-1.4.6L17 8l-.6-1.4L15 6l1.4-.6L17 4z" />
        </svg>
      )}
    </div>
  );
}

function SunWaveLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#0B1E3D" stroke="#F2B705" strokeWidth="1.5" />
        <path
          d="M24 9v4M14 13l2.5 2.5M34 13l-2.5 2.5M10 22h4M34 22h4"
          stroke="#F2B705"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M14 26a10 10 0 0 1 20 0" fill="#F2B705" />
        <path
          d="M8 31c4-2.5 8-2.5 12 0s8 2.5 12 0 6-2 8-1"
          stroke="#60A5FA"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M10 36c4-2 8-2 12 0s8 2 12 0"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
      <div>
        <div
          className="bronzeju-serif"
          style={{
            fontSize: '1.35rem',
            fontWeight: 700,
            color: '#FAF6EE',
            lineHeight: 1.05,
            letterSpacing: '0.01em',
          }}
        >
          Bronze da <span style={{ color: '#F2B705' }}>Jú</span>
        </div>
        <div
          style={{
            fontSize: '0.68rem',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: '#C7D3E8',
            fontWeight: 600,
          }}
        >
          Jardim Ingá • Natural & Cabine
        </div>
      </div>
    </div>
  );
}

export default function BronzeJuLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedGoalId, setSelectedGoalId] = useState<string>(GOAL_RECOMMENDATIONS[0].id);
  const [careTab, setCareTab] = useState<'pre' | 'post'>('pre');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [flyerLightboxOpen, setFlyerLightboxOpen] = useState(false);

  // Express Booking Form State
  const [clientName, setClientName] = useState('');
  const [selectedProcedureId, setSelectedProcedureId] = useState('cabine-com-banho');
  const [preferredPeriod, setPreferredPeriod] = useState('Período da Manhã');
  const [paymentMethod, setPaymentMethod] = useState('Pix / Dinheiro (valor da tabela)');
  const [bookingNotes, setBookingNotes] = useState('');
  const [bookingReadyUrl, setBookingReadyUrl] = useState('');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  useEffect(() => {
    if (!flyerLightboxOpen && !menuOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFlyerLightboxOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [flyerLightboxOpen, menuOpen]);

  const activeGoal = useMemo(
    () => GOAL_RECOMMENDATIONS.find((g) => g.id === selectedGoalId) || GOAL_RECOMMENDATIONS[0],
    [selectedGoalId]
  );

  const recommendedProcedure = useMemo(
    () => BRONZE_PROCEDURES.find((p) => p.id === activeGoal.procedureId) || BRONZE_PROCEDURES[3],
    [activeGoal]
  );

  const openAssistant = (question?: string) => {
    window.dispatchEvent(new CustomEvent('open-bronzeju-chat', { detail: { question } }));
  };

  const handleSelectProcedureForBooking = (procedureId: string) => {
    setSelectedProcedureId(procedureId);
    const el = document.getElementById('agendamento-rapido');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const proc = BRONZE_PROCEDURES.find((p) => p.id === selectedProcedureId) || BRONZE_PROCEDURES[3];
    const cleanName = clientName.trim() || 'Cliente';

    const message = [
      `Olá Jú! ☀️ Quero agendar meu bronze no *Bronze da Jú* pelo site!`,
      ``,
      `• *Nome:* ${cleanName}`,
      `• *Procedimento:* ${proc.name} (${proc.priceFormatted})`,
      `• *Preferência de horário:* ${preferredPeriod}`,
      `• *Forma de pagamento:* ${paymentMethod}`,
      bookingNotes.trim() ? `• *Observação:* ${bookingNotes.trim()}` : '',
      ``,
      `Quais horários você tem disponíveis?`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildBronzeJuWhatsappUrl(message);
    setBookingReadyUrl(url);
    setBookingSubmitted(true);

    if (typeof window !== 'undefined') {
      window.location.href = url;
    }
  };

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'HealthAndBeautyBusiness',
      name: BRONZE_JU_INFO.brandName,
      description:
        'Espaço especializado em Bronzeamento Natural no Sol, Bronzeamento Masculino, Bronzeamento na Cabine em 20 minutos e Banho de Lua no Jardim Ingá.',
      url: 'https://domino-automate.com.br/BronzeJu',
      telephone: '+55-61-99530-5970',
      priceRange: 'R$ 80 - R$ 150',
      sameAs: [BRONZE_JU_INFO.instagramUrl],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua Epaminondas Roriz, Qd. 08, Lt. 02/03 - Jardim Ingá',
        addressLocality: 'Luziânia',
        addressRegion: 'GO',
        addressCountry: 'BR',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Tabela Oficial de Valores Bronze da Jú',
        itemListElement: BRONZE_PROCEDURES.map((proc) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: proc.name,
            description: proc.shortPitch,
          },
          price: proc.price,
          priceCurrency: 'BRL',
        })),
      },
    }),
    []
  );

  const heroWhatsappUrl = buildBronzeJuWhatsappUrl(
    'Olá Jú! ☀️ Vi o site do Bronze da Jú e gostaria de saber os horários disponíveis para agendar meu bronze!'
  );

  return (
    <div
      className="bronzeju-root"
      style={{
        backgroundColor: '#061124',
        color: '#FAF6EE',
        minHeight: '100vh',
        overflowX: 'hidden',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&display=swap');
        .bronzeju-serif {
          font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
        }
        .bronzeju-nav-links {
          display: flex;
          align-items: center;
          gap: 1.75rem;
        }
        .bronzeju-mobile-toggle {
          display: none;
        }
        .bronzeju-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 3rem;
          align-items: center;
        }
        .bronzeju-prices-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
        }
        .bronzeju-ritual-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 3rem;
          align-items: center;
        }
        .bronzeju-location-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2.5rem;
          align-items: stretch;
        }
        .bronzeju-btn-gold {
          background: linear-gradient(135deg, #F2B705 0%, #D99B00 100%);
          color: #061124;
          font-weight: 800;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .bronzeju-btn-gold:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(242, 183, 5, 0.32);
        }
        .bronzeju-btn-outline:hover {
          background-color: rgba(242, 183, 5, 0.14) !important;
          border-color: #F2B705 !important;
        }
        .bronzeju-card-hover {
          transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }
        .bronzeju-card-hover:hover {
          transform: translateY(-4px);
        }
        .bronzeju-sticky-mobile-cta {
          display: none;
        }
        @media (max-width: 960px) {
          .bronzeju-nav-links {
            display: none;
          }
          .bronzeju-mobile-toggle {
            display: inline-flex;
          }
          .bronzeju-hero-grid,
          .bronzeju-ritual-grid,
          .bronzeju-location-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
          .bronzeju-prices-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .bronzeju-sticky-mobile-cta {
            display: flex;
          }
          .bronzeju-floating-chat-launcher {
            display: none !important;
          }
        }
      `}</style>

      {/* HEADER FIXO */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 60,
          backgroundColor: 'rgba(6, 17, 36, 0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(242, 183, 5, 0.22)',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0.85rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <a href="#topo" aria-label="Início Bronze da Jú">
            <SunWaveLogo />
          </a>

          <nav className="bronzeju-nav-links" aria-label="Navegação principal Bronze da Jú">
            <a href="#valores" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#E5ECF8' }}>
              Valores
            </a>
            <a href="#ritual-cabine" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#E5ECF8' }}>
              Cabine 20 min
            </a>
            <a href="#cuidados" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#E5ECF8' }}>
              Cuidados
            </a>
            <a href="#localizacao" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#E5ECF8' }}>
              Localização
            </a>
            <button
              type="button"
              onClick={() => openAssistant()}
              className="bronzeju-btn-outline"
              style={{
                padding: '0.62rem 1.05rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(242, 183, 5, 0.08)',
                color: '#FFE285',
                border: '1px solid rgba(242, 183, 5, 0.4)',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Assistente IA ☀
            </button>
            <a
              href={heroWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bronzeju-btn-gold"
              style={{
                padding: '0.7rem 1.3rem',
                borderRadius: '9999px',
                fontSize: '0.88rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              Agendar Agora
            </a>
          </nav>

          <button
            type="button"
            className="bronzeju-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              backgroundColor: 'rgba(242, 183, 5, 0.14)',
              border: '1px solid rgba(242, 183, 5, 0.35)',
              color: '#F2B705',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.35rem',
              cursor: 'pointer',
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {menuOpen && (
          <div
            style={{
              backgroundColor: '#0A1C3B',
              borderTop: '1px solid rgba(242, 183, 5, 0.2)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem',
            }}
          >
            {[
              { label: 'Tabela de Valores', href: '#valores' },
              { label: 'Cabine 20 min & Banho de Lua', href: '#ritual-cabine' },
              { label: 'Cuidados Pré e Pós-Bronze', href: '#cuidados' },
              { label: 'Agendamento Rápido', href: '#agendamento-rapido' },
              { label: 'Onde Estamos (Jardim Ingá)', href: '#localizacao' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: '#FAF6EE',
                  padding: '0.4rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openAssistant();
              }}
              style={{
                marginTop: '0.35rem',
                padding: '0.85rem 1rem',
                borderRadius: '12px',
                backgroundColor: 'rgba(242, 183, 5, 0.15)',
                color: '#FFE285',
                border: '1px solid rgba(242, 183, 5, 0.45)',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
              }}
            >
              ☀️ Tirar Dúvidas com a Assistente Sol
            </button>
          </div>
        )}
      </header>

      {/* 1. HERO EDITORIAL SOLAR */}
      <section
        id="topo"
        style={{
          position: 'relative',
          padding: 'clamp(3rem, 6vw, 5.5rem) 1.25rem clamp(3.5rem, 6vw, 5.5rem)',
          background:
            'radial-gradient(circle at 80% 15%, rgba(242, 183, 5, 0.16) 0%, rgba(11, 30, 61, 0.4) 42%, #061124 78%)',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }} className="bronzeju-hero-grid">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.42rem 0.95rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(242, 183, 5, 0.14)',
                border: '1px solid rgba(242, 183, 5, 0.4)',
                color: '#FFE285',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.35rem',
              }}
            >
              <span>☀</span>
              <span>Jardim Ingá • Bronzeamento Natural & Cabine</span>
            </div>

            <h1
              className="bronzeju-serif"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4.15rem)',
                lineHeight: 1.07,
                fontWeight: 700,
                color: '#FFFDF9',
                marginBottom: '1.25rem',
                letterSpacing: '-0.015em',
              }}
            >
              Você bronzeada em{' '}
              <span style={{ color: '#F2B705', fontStyle: 'italic' }}>20 minutos</span>, em qualquer
              estação do ano.
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.02rem, 1.4vw, 1.18rem)',
                lineHeight: 1.65,
                color: '#D7DFEE',
                maxWidth: '580px',
                marginBottom: '2rem',
              }}
            >
              Do <strong style={{ color: '#FFFDF9' }}>Bronzeamento Natural no Sol</strong> à{' '}
              <strong style={{ color: '#FFFDF9' }}>Cabine com Banho de Lua</strong> e atendimento{' '}
              <strong style={{ color: '#FFFDF9' }}>Masculino</strong>. No{' '}
              <strong style={{ color: '#F2B705' }}>Bronze da Jú</strong>, cada detalhe é pensado para
              entregar marquinha nítida, pele dourada e autoestima lá em cima — faça chuva ou faça sol.
            </p>

            {/* CTAs principais (Fitts' Law: alvos grandes e claros) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginBottom: '2rem' }}>
              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bronzeju-btn-gold"
                style={{
                  padding: '0.95rem 1.8rem',
                  borderRadius: '14px',
                  fontSize: '1rem',
                  minHeight: '54px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  textDecoration: 'none',
                }}
              >
                <span>Agendar no WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>

              <button
                type="button"
                onClick={() => openAssistant()}
                className="bronzeju-btn-outline"
                style={{
                  padding: '0.95rem 1.5rem',
                  borderRadius: '14px',
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  minHeight: '54px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  color: '#FFFDF9',
                  border: '1px solid rgba(242, 183, 5, 0.45)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                }}
              >
                <span>☀</span>
                <span>Tirar Dúvidas com a Assistente Virtual</span>
              </button>
            </div>

            {/* Faixa de Confiança / Provas Imediatas */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '0.9rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              }}
            >
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#F2B705' }}>20 min</div>
                <div style={{ fontSize: '0.8rem', color: '#C7D3E8' }}>Sessão rápida na Cabine</div>
              </div>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#F2B705' }}>A partir de R$ 80</div>
                <div style={{ fontSize: '0.8rem', color: '#C7D3E8' }}>4 modalidades exclusivas</div>
              </div>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#F2B705' }}>Pix & Cartão</div>
                <div style={{ fontSize: '0.8rem', color: '#C7D3E8' }}>Cartão com acréscimos</div>
              </div>
            </div>
          </div>

          {/* Bloco Visual Assimétrico */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1px solid rgba(242, 183, 5, 0.38)',
                boxShadow: '0 28px 65px rgba(0, 0, 0, 0.55)',
                aspectRatio: '4 / 3',
                backgroundColor: '#0B1E3D',
              }}
            >
              <Image
                src="/bronze-ju-assets/hero-bronze-lounge.jpg"
                alt="Ambiente solar exclusivo inspirado no Bronze da Jú"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 45vw"
                style={{ objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(6, 17, 36, 0.08) 45%, rgba(6, 17, 36, 0.84) 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '1.2rem',
                  left: '1.2rem',
                  right: '1.2rem',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#F2B705', fontWeight: 700 }}>
                    Experiência Solar • {BRONZE_JU_INFO.instagramHandle}
                  </div>
                  <div className="bronzeju-serif" style={{ fontSize: '1.3rem', fontWeight: 700, color: '#FFFDF9' }}>
                    Marquinha Perfeita o Ano Inteiro
                  </div>
                </div>
                <a
                  href="#valores"
                  style={{
                    padding: '0.5rem 0.9rem',
                    borderRadius: '10px',
                    backgroundColor: '#F2B705',
                    color: '#061124',
                    fontWeight: 800,
                    fontSize: '0.82rem',
                    whiteSpace: 'nowrap',
                    textDecoration: 'none',
                  }}
                >
                  Ver Valores ↓
                </a>
              </div>
            </div>

            {/* Cartão âncora sobreposto com o Flyer Real da Jú */}
            <button
              type="button"
              onClick={() => setFlyerLightboxOpen(true)}
              aria-label="Ampliar Tabela Oficial do Bronze da Jú"
              style={{
                marginTop: '1rem',
                width: '100%',
                padding: '0.85rem 1rem',
                borderRadius: '16px',
                backgroundColor: '#0B1E3D',
                border: '1px solid rgba(242, 183, 5, 0.35)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: '54px',
                  height: '72px',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  position: 'relative',
                  flexShrink: 0,
                  border: '1px solid rgba(242, 183, 5, 0.5)',
                }}
              >
                <Image
                  src="/bronze-ju-assets/tabela-oficial.jpg"
                  alt="Arte oficial Tabela de Valores Bronze da Jú"
                  fill
                  sizes="60px"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.74rem', color: '#F2B705', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Tabela Oficial Bronze da Jú
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFDF9', marginTop: '2px' }}>
                  Natural R$ 80 • Masculino R$ 100 • Cabine R$ 120 / R$ 150
                </div>
                <div style={{ fontSize: '0.78rem', color: '#C7D3E8', marginTop: '2px' }}>
                  Clique para visualizar a tabela oficial em tela cheia ↗
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. SELETOR INTERATIVO: QUAL O BRONZE IDEAL PARA VOCÊ? (LIGHT IVORY EDITORIAL) */}
      <section
        style={{
          backgroundColor: '#FBF7F0',
          color: '#0B1B36',
          padding: 'clamp(3.5rem, 6vw, 5.25rem) 1.25rem',
          borderTop: '3px solid #F2B705',
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem' }}>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#B86B27',
              }}
            >
              Escolha Inteligente em 1 Clique
            </span>
            <h2
              className="bronzeju-serif"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)',
                color: '#061124',
                fontWeight: 700,
                marginTop: '0.45rem',
                lineHeight: 1.15,
              }}
            >
              Qual o bronze ideal para o seu momento hoje?
            </h2>
            <p style={{ color: '#475569', marginTop: '0.65rem', fontSize: '1rem' }}>
              Selecione o que você procura e veja nossa recomendação sob medida na hora:
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '0.9rem',
              marginBottom: '2rem',
            }}
          >
            {GOAL_RECOMMENDATIONS.map((goal) => {
              const isSelected = goal.id === selectedGoalId;
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => setSelectedGoalId(goal.id)}
                  aria-pressed={isSelected}
                  style={{
                    padding: '1.15rem 1.2rem',
                    borderRadius: '16px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    backgroundColor: isSelected ? '#061124' : '#FFFFFF',
                    color: isSelected ? '#FFFDF9' : '#0B1B36',
                    border: isSelected ? '2px solid #F2B705' : '1px solid #E5DAC6',
                    boxShadow: isSelected
                      ? '0 14px 32px rgba(6, 17, 36, 0.2)'
                      : '0 4px 12px rgba(11, 27, 54, 0.04)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: '0.96rem',
                      color: isSelected ? '#F2B705' : '#061124',
                    }}
                  >
                    {goal.label}
                  </div>
                  <div
                    style={{
                      fontSize: '0.82rem',
                      color: isSelected ? '#D7DFEE' : '#5B677B',
                      marginTop: '0.3rem',
                    }}
                  >
                    {goal.sublabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Resultado da Recomendação */}
          <div
            style={{
              backgroundColor: '#061124',
              color: '#FFFDF9',
              borderRadius: '22px',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              border: '1px solid rgba(242, 183, 5, 0.45)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.75rem',
              boxShadow: '0 22px 48px rgba(6, 17, 36, 0.16)',
            }}
          >
            <div style={{ flex: '1 1 360px' }}>
              <div
                style={{
                  display: 'inline-block',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(242, 183, 5, 0.18)',
                  color: '#F2B705',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.7rem',
                }}
              >
                Recomendação Ideal Para Você • {recommendedProcedure.duration}
              </div>
              <h3
                className="bronzeju-serif"
                style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2rem)', fontWeight: 700, color: '#FFFDF9' }}
              >
                {recommendedProcedure.name}
              </h3>
              <p style={{ color: '#D7DFEE', marginTop: '0.6rem', lineHeight: 1.6, fontSize: '0.98rem' }}>
                {activeGoal.reason}
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '0.85rem',
                minWidth: '220px',
              }}
            >
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.75rem', color: '#C7D3E8', textTransform: 'uppercase' }}>
                  Investimento (Pix / Dinheiro)
                </div>
                <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#F2B705', lineHeight: 1.05 }}>
                  {recommendedProcedure.priceFormatted}
                </div>
              </div>
              <a
                href={buildBronzeJuWhatsappUrl(
                  `Olá Jú! ☀️ Fiz a escolha no site do Bronze da Jú e quero agendar o *${recommendedProcedure.name} (${recommendedProcedure.priceFormatted})*. Quais horários você tem disponíveis?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bronzeju-btn-gold"
                style={{
                  padding: '0.85rem 1.5rem',
                  borderRadius: '12px',
                  fontSize: '0.94rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                Agendar Este Bronze →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TABELA DE VALORES & PROCEDIMENTOS (OFFER STACK COM VON RESTORFF) */}
      <section
        id="valores"
        style={{
          padding: 'clamp(4rem, 7vw, 6rem) 1.25rem',
          backgroundColor: '#061124',
          scrollMarginTop: '72px',
        }}
      >
        <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 3rem' }}>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#F2B705',
              }}
            >
              Tabela Oficial de Valores
            </span>
            <h2
              className="bronzeju-serif"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.2rem)',
                fontWeight: 700,
                color: '#FFFDF9',
                marginTop: '0.45rem',
                lineHeight: 1.12,
              }}
            >
              Escolha Sua Experiência no <span style={{ color: '#F2B705' }}>Bronze da Jú</span>
            </h2>
            <p style={{ color: '#C7D3E8', marginTop: '0.75rem', fontSize: '1.02rem' }}>
              Transparência total nos valores e protocolos pensados para entregar um dourado
              impecável com conforto e segurança.
            </p>
          </div>

          <div className="bronzeju-prices-grid">
            {BRONZE_PROCEDURES.map((proc) => {
              const isFeatured = Boolean(proc.featured);
              return (
                <article
                  key={proc.id}
                  className="bronzeju-card-hover"
                  style={{
                    position: 'relative',
                    borderRadius: '22px',
                    padding: '2rem',
                    backgroundColor: isFeatured ? '#0F264D' : '#0B1B36',
                    border: isFeatured
                      ? '2px solid #F2B705'
                      : '1px solid rgba(242, 183, 5, 0.24)',
                    boxShadow: isFeatured
                      ? '0 22px 54px rgba(242, 183, 5, 0.16)'
                      : '0 14px 36px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.35rem',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        marginBottom: '1.15rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                        <ProcedureIcon type={proc.icon} featured={isFeatured} />
                        <div>
                          {proc.badge && (
                            <span
                              style={{
                                display: 'inline-block',
                                fontSize: '0.72rem',
                                fontWeight: 800,
                                textTransform: 'uppercase',
                                letterSpacing: '0.09em',
                                padding: '0.22rem 0.65rem',
                                borderRadius: '9999px',
                                backgroundColor: isFeatured ? '#F2B705' : 'rgba(242, 183, 5, 0.15)',
                                color: isFeatured ? '#061124' : '#FFE285',
                                marginBottom: '0.35rem',
                              }}
                            >
                              {proc.badge}
                            </span>
                          )}
                          <h3
                            className="bronzeju-serif"
                            style={{
                              fontSize: '1.42rem',
                              fontWeight: 700,
                              color: '#FFFDF9',
                              lineHeight: 1.2,
                            }}
                          >
                            {proc.name}
                          </h3>
                          <div style={{ fontSize: '0.84rem', color: '#B7C6DF', marginTop: '2px' }}>
                            {proc.subtitle}
                          </div>
                        </div>
                      </div>

                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div
                          style={{
                            fontSize: '2.15rem',
                            fontWeight: 800,
                            color: '#F2B705',
                            lineHeight: 1,
                          }}
                        >
                          {proc.priceFormatted}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#B7C6DF', marginTop: '4px' }}>
                          {proc.duration}
                        </div>
                      </div>
                    </div>

                    <p style={{ color: '#E2E9F5', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                      {proc.shortPitch}
                    </p>

                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.55rem',
                      }}
                    >
                      {proc.highlights.map((item) => (
                        <li
                          key={item}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.55rem',
                            fontSize: '0.88rem',
                            color: '#D7DFEE',
                          }}
                        >
                          <span style={{ color: '#F2B705', fontWeight: 800, flexShrink: 0 }}>✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.09)' }}>
                    <button
                      type="button"
                      onClick={() => handleSelectProcedureForBooking(proc.id)}
                      className={isFeatured ? 'bronzeju-btn-gold' : 'bronzeju-btn-outline'}
                      style={{
                        flex: '1 1 180px',
                        padding: '0.85rem 1.2rem',
                        borderRadius: '12px',
                        fontSize: '0.92rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        minHeight: '48px',
                        ...(isFeatured
                          ? {}
                          : {
                              backgroundColor: 'rgba(242, 183, 5, 0.12)',
                              color: '#FFE285',
                              border: '1px solid rgba(242, 183, 5, 0.45)',
                            }),
                      }}
                    >
                      Quero Agendar ({proc.priceFormatted})
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        openAssistant(`Me explique melhor como funciona o ${proc.name} de ${proc.priceFormatted}!`)
                      }
                      style={{
                        padding: '0.85rem 1rem',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        color: '#E5ECF8',
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        minHeight: '48px',
                      }}
                    >
                      Tirar dúvida IA
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Banner de Pagamento Transparente */}
          <div
            style={{
              marginTop: '2rem',
              padding: '1.15rem 1.5rem',
              borderRadius: '16px',
              backgroundColor: 'rgba(242, 183, 5, 0.1)',
              border: '1px solid rgba(242, 183, 5, 0.35)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '1.35rem' }} aria-hidden="true">💳</span>
              <div>
                <div style={{ fontWeight: 700, color: '#FFFDF9', fontSize: '0.96rem' }}>
                  Formas de Pagamento Facilitadas
                </div>
                <div style={{ color: '#FFE285', fontSize: '0.86rem' }}>
                  {BRONZE_JU_INFO.paymentNote}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFlyerLightboxOpen(true)}
              style={{
                padding: '0.62rem 1.1rem',
                borderRadius: '10px',
                backgroundColor: '#0B1E3D',
                color: '#F2B705',
                border: '1px solid rgba(242, 183, 5, 0.45)',
                fontWeight: 700,
                fontSize: '0.84rem',
                cursor: 'pointer',
              }}
            >
              Ver Arte Oficial da Tabela ↗
            </button>
          </div>
        </div>
      </section>

      {/* 4. O DIFERENCIAL DA CABINE 20 MIN & RITUAL BANHO DE LUA */}
      <section
        id="ritual-cabine"
        style={{
          backgroundColor: '#F3EAD8',
          color: '#0B1B36',
          padding: 'clamp(4rem, 7vw, 6rem) 1.25rem',
          scrollMarginTop: '72px',
        }}
      >
        <div style={{ maxWidth: '1160px', margin: '0 auto' }} className="bronzeju-ritual-grid">
          <div
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              aspectRatio: '4 / 3',
              boxShadow: '0 24px 54px rgba(6, 17, 36, 0.18)',
              border: '2px solid rgba(184, 107, 39, 0.35)',
            }}
          >
            <Image
              src="/bronze-ju-assets/cabine-ritual.jpg"
              alt="Cabine de bronzeamento e ritual de Banho de Lua iluminador"
              fill
              sizes="(max-width: 960px) 100vw, 48vw"
              style={{ objectFit: 'cover' }}
            />
          </div>

          <div>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#9A5316',
              }}
            >
              Tecnologia + Cuidado com a Pele
            </span>
            <h2
              className="bronzeju-serif"
              style={{
                fontSize: 'clamp(1.9rem, 3.3vw, 2.95rem)',
                fontWeight: 700,
                color: '#061124',
                marginTop: '0.45rem',
                lineHeight: 1.14,
              }}
            >
              Por que o Combo Cabine + Banho de Lua é o queridinho das clientes?
            </h2>
            <p style={{ color: '#334155', fontSize: '1.02rem', lineHeight: 1.68, marginTop: '1rem' }}>
              Quem tem rotina corrida não precisa esperar o fim de semana ensolarado para se sentir
              linda e bronzeada. Na nossa cabine, em <strong>apenas 20 minutos</strong> você ativa o
              dourado da pele — e ao combinar com o <strong>Banho de Lua (R$ 150)</strong>, os pelos
              ficam suavemente douradinhos, a pele ganha toque aveludado e a marquinha se destaca muito mais.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.65rem' }}>
              {[
                {
                  title: 'Zero dependência do clima',
                  desc: 'Chuva, frio ou céu nublado? Seu bronze acontece no horário marcado em qualquer estação do ano.',
                },
                {
                  title: '20 minutos que cabem na sua agenda',
                  desc: 'Ideal para antes de festas, viagens, casamentos, ensaios ou para manter a autoestima elevada o mês inteiro.',
                },
                {
                  title: 'Contraste e brilho de verão com Banho de Lua',
                  desc: 'Pelos dourados + pele hidratada e luminosa realçam o contorno da marquinha de forma imediata.',
                },
              ].map((benefit) => (
                <div
                  key={benefit.title}
                  style={{
                    padding: '1rem 1.2rem',
                    borderRadius: '14px',
                    backgroundColor: '#FFFDF9',
                    borderLeft: '4px solid #D99B00',
                    boxShadow: '0 6px 18px rgba(6, 17, 36, 0.06)',
                  }}
                >
                  <div style={{ fontWeight: 800, color: '#061124', fontSize: '0.98rem' }}>
                    {benefit.title}
                  </div>
                  <div style={{ color: '#475569', fontSize: '0.88rem', marginTop: '0.25rem', lineHeight: 1.55 }}>
                    {benefit.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. GUIA DE CUIDADOS PRÉ E PÓS-BRONZE */}
      <section
        id="cuidados"
        style={{
          backgroundColor: '#FBF7F0',
          color: '#0B1B36',
          padding: 'clamp(3.75rem, 6vw, 5.5rem) 1.25rem',
          scrollMarginTop: '72px',
        }}
      >
        <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.25rem' }}>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#B86B27',
              }}
            >
              Segredo da Marquinha Duradoura
            </span>
            <h2
              className="bronzeju-serif"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.8rem)',
                fontWeight: 700,
                color: '#061124',
                marginTop: '0.4rem',
              }}
            >
              Guia de Cuidados Antes e Depois da Sessão
            </h2>

            {/* Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Cuidados pré e pós bronzeamento"
              style={{
                display: 'inline-flex',
                padding: '0.35rem',
                borderRadius: '9999px',
                backgroundColor: '#E9DEC8',
                marginTop: '1.5rem',
                gap: '0.35rem',
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={careTab === 'pre'}
                onClick={() => setCareTab('pre')}
                style={{
                  padding: '0.7rem 1.45rem',
                  borderRadius: '9999px',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  backgroundColor: careTab === 'pre' ? '#061124' : 'transparent',
                  color: careTab === 'pre' ? '#F2B705' : '#334155',
                  transition: 'all 0.2s ease',
                }}
              >
                1. Antes da Sessão (Pré-Bronze)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={careTab === 'post'}
                onClick={() => setCareTab('post')}
                style={{
                  padding: '0.7rem 1.45rem',
                  borderRadius: '9999px',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  backgroundColor: careTab === 'post' ? '#061124' : 'transparent',
                  color: careTab === 'post' ? '#F2B705' : '#334155',
                  transition: 'all 0.2s ease',
                }}
              >
                2. Depois da Sessão (Pós-Bronze)
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {(careTab === 'pre' ? PRE_CARE_STEPS : POST_CARE_STEPS).map((step, idx) => (
              <div
                key={step.title}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '18px',
                  padding: '1.5rem',
                  border: '1px solid #E5DAC6',
                  boxShadow: '0 8px 24px rgba(6, 17, 36, 0.05)',
                }}
              >
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    backgroundColor: '#061124',
                    color: '#F2B705',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.9rem',
                  }}
                >
                  0{idx + 1}
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#061124', marginBottom: '0.45rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ASSISTENTE VIRTUAL ESPECIALISTA EM BRONZEAMENTO */}
      <section
        style={{
          padding: 'clamp(4rem, 6vw, 5.5rem) 1.25rem',
          background: 'linear-gradient(135deg, #0A1D3D 0%, #061124 100%)',
          borderTop: '1px solid rgba(242, 183, 5, 0.28)',
          borderBottom: '1px solid rgba(242, 183, 5, 0.28)',
        }}
      >
        <div style={{ maxWidth: '1080px', margin: '0 auto', textAlign: 'center' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.9rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(242, 183, 5, 0.16)',
              border: '1px solid rgba(242, 183, 5, 0.4)',
              color: '#FFE285',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            ☀ Atendimento Inteligente 24h
          </span>

          <h2
            className="bronzeju-serif"
            style={{
              fontSize: 'clamp(1.9rem, 3.4vw, 2.95rem)',
              fontWeight: 700,
              color: '#FFFDF9',
              marginTop: '0.85rem',
              lineHeight: 1.15,
            }}
          >
            Converse agora com a <span style={{ color: '#F2B705' }}>Sol</span>, nossa Assistente
            Especialista em Bronzeamento
          </h2>
          <p
            style={{
              color: '#D7DFEE',
              maxWidth: '680px',
              margin: '0.75rem auto 2rem',
              fontSize: '1.02rem',
              lineHeight: 1.6,
            }}
          >
            Ficou com dúvida sobre qual modalidade escolher, tempo de sessão, cuidados com sua pele
            ou formas de pagamento? Clique em qualquer pergunta abaixo para receber resposta na hora:
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '0.85rem',
              marginBottom: '2rem',
            }}
          >
            {ASSISTANT_QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => openAssistant(q)}
                className="bronzeju-btn-outline"
                style={{
                  padding: '1.05rem 1.2rem',
                  borderRadius: '14px',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(242, 183, 5, 0.28)',
                  color: '#FFFDF9',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <span>{q}</span>
                <span style={{ color: '#F2B705', fontWeight: 800, flexShrink: 0 }}>→</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openAssistant()}
            className="bronzeju-btn-gold"
            style={{
              padding: '0.95rem 2rem',
              borderRadius: '9999px',
              fontSize: '0.98rem',
              cursor: 'pointer',
              minHeight: '52px',
            }}
          >
            ☀ Abrir Conversa Livre com a Assistente Sol
          </button>
        </div>
      </section>

      {/* 7. PRÉ-AGENDAMENTO EXPRESS DIRETO NO WHATSAPP DA JÚ */}
      <section
        id="agendamento-rapido"
        style={{
          padding: 'clamp(4rem, 7vw, 6rem) 1.25rem',
          backgroundColor: '#FBF7F0',
          color: '#0B1B36',
          scrollMarginTop: '72px',
        }}
      >
        <div style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#B86B27',
              }}
            >
              Reserva Rápida sem Complicação
            </span>
            <h2
              className="bronzeju-serif"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)',
                fontWeight: 700,
                color: '#061124',
                marginTop: '0.45rem',
              }}
            >
              Garanta Seu Horário no WhatsApp da Jú
            </h2>
            <p style={{ color: '#475569', marginTop: '0.55rem', fontSize: '0.98rem' }}>
              Preencha em 20 segundos e envie seu pedido prontinho direto para o WhatsApp{' '}
              <strong>{BRONZE_JU_INFO.whatsappDisplay}</strong>.
            </p>
          </div>

          {bookingSubmitted ? (
            <div
              style={{
                backgroundColor: '#061124',
                color: '#FFFDF9',
                borderRadius: '22px',
                padding: '2.5rem 1.75rem',
                textAlign: 'center',
                border: '2px solid #F2B705',
              }}
            >
              <div style={{ fontSize: '2.4rem', marginBottom: '0.75rem' }}>☀️</div>
              <h3 className="bronzeju-serif" style={{ fontSize: '1.75rem', color: '#F2B705', marginBottom: '0.65rem' }}>
                Pedido de Horário Pronto!
              </h3>
              <p style={{ color: '#D7DFEE', maxWidth: '520px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
                Estamos direcionando você para o WhatsApp oficial do <strong>Bronze da Jú</strong> com
                todos os detalhes preenchidos. Caso não tenha aberto automaticamente, clique abaixo:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
                <a
                  href={bookingReadyUrl || heroWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bronzeju-btn-gold"
                  style={{
                    padding: '0.95rem 1.8rem',
                    borderRadius: '14px',
                    fontSize: '0.98rem',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  Enviar Mensagem no WhatsApp da Jú ↗
                </a>
                <button
                  type="button"
                  onClick={() => setBookingSubmitted(false)}
                  style={{
                    padding: '0.95rem 1.35rem',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    color: '#FFFDF9',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Alterar Escolhas
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleBookingSubmit}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '22px',
                padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                border: '1px solid #E5DAC6',
                boxShadow: '0 18px 46px rgba(6, 17, 36, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.45rem',
              }}
            >
              <div>
                <label
                  htmlFor="bronze-client-name"
                  style={{ display: 'block', fontWeight: 700, fontSize: '0.92rem', color: '#061124', marginBottom: '0.45rem' }}
                >
                  1. Seu nome
                </label>
                <input
                  id="bronze-client-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ex: Camila Silva"
                  style={{
                    width: '100%',
                    padding: '0.88rem 1rem',
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    backgroundColor: '#FAF8F4',
                    color: '#061124',
                    fontSize: '0.96rem',
                  }}
                />
              </div>

              <div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#061124', marginBottom: '0.55rem' }}>
                  2. Qual procedimento você deseja agendar?
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.65rem' }}>
                  {BRONZE_PROCEDURES.map((proc) => {
                    const active = selectedProcedureId === proc.id;
                    return (
                      <button
                        key={proc.id}
                        type="button"
                        onClick={() => setSelectedProcedureId(proc.id)}
                        aria-pressed={active}
                        style={{
                          padding: '0.85rem 1rem',
                          borderRadius: '12px',
                          textAlign: 'left',
                          cursor: 'pointer',
                          backgroundColor: active ? '#061124' : '#FAF8F4',
                          color: active ? '#FFFDF9' : '#061124',
                          border: active ? '2px solid #F2B705' : '1px solid #D9CEBA',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{proc.name}</div>
                        <div style={{ fontSize: '0.82rem', color: active ? '#F2B705' : '#9A5316', fontWeight: 800, marginTop: '2px' }}>
                          {proc.priceFormatted} • {proc.duration}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.1rem' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#061124', marginBottom: '0.5rem' }}>
                    3. Melhor período para você
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {['Período da Manhã', 'Período da Tarde', 'Fim de Semana'].map((period) => {
                      const active = preferredPeriod === period;
                      return (
                        <button
                          key={period}
                          type="button"
                          onClick={() => setPreferredPeriod(period)}
                          aria-pressed={active}
                          style={{
                            padding: '0.55rem 0.9rem',
                            borderRadius: '9999px',
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            backgroundColor: active ? '#061124' : '#F3EAD8',
                            color: active ? '#F2B705' : '#334155',
                            border: active ? '1px solid #F2B705' : '1px solid #DFD2B8',
                          }}
                        >
                          {period}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#061124', marginBottom: '0.5rem' }}>
                    4. Forma de pagamento prevista
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {['Pix / Dinheiro (valor da tabela)', 'Cartão (com acréscimos)'].map((method) => {
                      const active = paymentMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          aria-pressed={active}
                          style={{
                            padding: '0.55rem 0.9rem',
                            borderRadius: '9999px',
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            backgroundColor: active ? '#061124' : '#F3EAD8',
                            color: active ? '#F2B705' : '#334155',
                            border: active ? '1px solid #F2B705' : '1px solid #DFD2B8',
                          }}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="bronze-notes"
                  style={{ display: 'block', fontWeight: 700, fontSize: '0.92rem', color: '#061124', marginBottom: '0.45rem' }}
                >
                  Alguma observação ou dia específico? (opcional)
                </label>
                <input
                  id="bronze-notes"
                  type="text"
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  placeholder="Ex: Gostaria de ir na sexta-feira pela manhã"
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    backgroundColor: '#FAF8F4',
                    color: '#061124',
                    fontSize: '0.94rem',
                  }}
                />
              </div>

              <button
                type="submit"
                className="bronzeju-btn-gold"
                style={{
                  width: '100%',
                  padding: '1.05rem 1.5rem',
                  borderRadius: '14px',
                  fontSize: '1.02rem',
                  minHeight: '56px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                }}
              >
                <span>Enviar Pré-Agendamento no WhatsApp da Jú</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 8. PERGUNTAS FREQUENTES (FAQ) */}
      <section
        style={{
          padding: 'clamp(3.75rem, 6vw, 5.25rem) 1.25rem',
          backgroundColor: '#061124',
        }}
      >
        <div style={{ maxWidth: '880px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#F2B705',
              }}
            >
              Dúvidas Frequentes
            </span>
            <h2
              className="bronzeju-serif"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                fontWeight: 700,
                color: '#FFFDF9',
                marginTop: '0.4rem',
              }}
            >
              Tudo o Que Você Precisa Saber Antes de Vir
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {BRONZE_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  style={{
                    borderRadius: '16px',
                    backgroundColor: '#0B1B36',
                    border: isOpen
                      ? '1px solid rgba(242, 183, 5, 0.5)'
                      : '1px solid rgba(255, 255, 255, 0.1)',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      padding: '1.2rem 1.35rem',
                      backgroundColor: 'transparent',
                      color: '#FFFDF9',
                      fontSize: '1rem',
                      fontWeight: 700,
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <span>{faq.q}</span>
                    <span style={{ color: '#F2B705', fontSize: '1.3rem', flexShrink: 0 }}>
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: '0 1.35rem 1.25rem',
                        color: '#D7DFEE',
                        fontSize: '0.94rem',
                        lineHeight: 1.65,
                      }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. LOCALIZAÇÃO & CONTATOS OFICIAIS */}
      <section
        id="localizacao"
        style={{
          padding: 'clamp(4rem, 6vw, 5.5rem) 1.25rem',
          backgroundColor: '#0A1A36',
          borderTop: '1px solid rgba(242, 183, 5, 0.22)',
          scrollMarginTop: '72px',
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto' }} className="bronzeju-location-grid">
          <div
            style={{
              backgroundColor: '#061124',
              borderRadius: '22px',
              padding: 'clamp(1.75rem, 3.5vw, 2.6rem)',
              border: '1px solid rgba(242, 183, 5, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#F2B705',
                }}
              >
                Onde Estamos • Fácil Acesso
              </span>
              <h2
                className="bronzeju-serif"
                style={{
                  fontSize: 'clamp(1.85rem, 3vw, 2.55rem)',
                  fontWeight: 700,
                  color: '#FFFDF9',
                  marginTop: '0.45rem',
                  lineHeight: 1.15,
                }}
              >
                Venha Viver Seu Momento Solar no Jardim Ingá
              </h2>

              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.3rem', color: '#F2B705' }} aria-hidden="true">📍</span>
                  <div>
                    <div style={{ fontWeight: 700, color: '#FFFDF9', fontSize: '1rem' }}>
                      {BRONZE_JU_INFO.addressLine1} — {BRONZE_JU_INFO.neighborhood}
                    </div>
                    <div style={{ color: '#FFE285', fontSize: '0.9rem', marginTop: '2px' }}>
                      Referência: {BRONZE_JU_INFO.referencePoint}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.3rem', color: '#22C55E' }} aria-hidden="true">💬</span>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#B7C6DF' }}>WhatsApp Oficial para Agendamento</div>
                    <a
                      href={heroWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontWeight: 800, color: '#FFFDF9', fontSize: '1.12rem' }}
                    >
                      {BRONZE_JU_INFO.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.3rem', color: '#F2B705' }} aria-hidden="true">📸</span>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#B7C6DF' }}>Siga e veja resultados reais</div>
                    <a
                      href={BRONZE_JU_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontWeight: 800, color: '#F2B705', fontSize: '1.08rem' }}
                    >
                      {BRONZE_JU_INFO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              <a
                href={BRONZE_JU_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bronzeju-btn-gold"
                style={{
                  padding: '0.85rem 1.4rem',
                  borderRadius: '12px',
                  fontSize: '0.92rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                Abrir Rota no Google Maps ↗
              </a>
              <a
                href={BRONZE_JU_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bronzeju-btn-outline"
                style={{
                  padding: '0.85rem 1.35rem',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(242, 183, 5, 0.4)',
                  color: '#FFFDF9',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  textDecoration: 'none',
                }}
              >
                Ver Instagram {BRONZE_JU_INFO.instagramHandle}
              </a>
            </div>
          </div>

          {/* Arte Oficial em Destaque */}
          <div
            style={{
              backgroundColor: '#061124',
              borderRadius: '22px',
              padding: '1.25rem',
              border: '1px solid rgba(242, 183, 5, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.9rem',
            }}
          >
            <button
              type="button"
              onClick={() => setFlyerLightboxOpen(true)}
              aria-label="Ampliar panfleto oficial do Bronze da Jú"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '300px',
                aspectRatio: '2 / 3',
                borderRadius: '14px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: '1px solid rgba(242, 183, 5, 0.45)',
                backgroundColor: '#0B1B36',
              }}
            >
              <Image
                src="/bronze-ju-assets/tabela-oficial.jpg"
                alt="Tabela Oficial de Valores Bronze da Jú"
                fill
                sizes="300px"
                style={{ objectFit: 'cover' }}
              />
            </button>
            <span style={{ fontSize: '0.8rem', color: '#C7D3E8' }}>
              Toque na imagem para ampliar a tabela oficial
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          backgroundColor: '#040C1A',
          borderTop: '1px solid rgba(242, 183, 5, 0.18)',
          padding: '2.5rem 1.25rem 5.5rem',
        }}
      >
        <div
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div>
            <SunWaveLogo />
            <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginTop: '0.6rem', maxWidth: '420px' }}>
              {BRONZE_JU_INFO.fullAddress} • {BRONZE_JU_INFO.whatsappDisplay}
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.8rem', color: '#C7D3E8' }}>
              Site de Alta Conversão & Assistente IA desenvolvidos por{' '}
              <Link href="/" style={{ color: '#F2B705', fontWeight: 700, textDecoration: 'underline' }}>
                Domino Automate
              </Link>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.35rem' }}>
              <Link href="/Estudios" style={{ color: '#94A3B8', textDecoration: 'underline' }}>
                Conheça nossas soluções para Estúdios de Beleza & Estética
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* BARRA STICKY MOBILE PARA CONVERSÃO RÁPIDA */}
      <div
        className="bronzeju-sticky-mobile-cta"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 75,
          padding: '0.65rem 0.9rem',
          backgroundColor: 'rgba(6, 17, 36, 0.96)',
          borderTop: '1px solid rgba(242, 183, 5, 0.35)',
          gap: '0.6rem',
          alignItems: 'center',
        }}
      >
        <a
          href={heroWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bronzeju-btn-gold"
          style={{
            flex: 1,
            padding: '0.78rem 1rem',
            borderRadius: '12px',
            fontSize: '0.88rem',
            textAlign: 'center',
            textDecoration: 'none',
          }}
        >
          Agendar WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openAssistant()}
          style={{
            padding: '0.78rem 1rem',
            borderRadius: '12px',
            backgroundColor: '#0E2244',
            color: '#FFE285',
            border: '1px solid rgba(242, 183, 5, 0.45)',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer',
          }}
        >
          ☀ IA Sol
        </button>
      </div>

      {/* LIGHTBOX TABELA OFICIAL */}
      {flyerLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tabela Oficial de Valores Bronze da Jú"
          onClick={() => setFlyerLightboxOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            backgroundColor: 'rgba(3, 9, 20, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '500px',
              width: '100%',
              maxHeight: '90vh',
              borderRadius: '18px',
              overflow: 'hidden',
              border: '2px solid #F2B705',
              backgroundColor: '#061124',
            }}
          >
            <button
              type="button"
              onClick={() => setFlyerLightboxOpen(false)}
              aria-label="Fechar visualização da tabela"
              style={{
                position: 'absolute',
                top: '0.75rem',
                right: '0.75rem',
                zIndex: 2,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(6, 17, 36, 0.88)',
                color: '#F2B705',
                border: '1px solid #F2B705',
                fontSize: '1.15rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
            <Image
              src="/bronze-ju-assets/tabela-oficial.jpg"
              alt="Tabela Oficial de Valores Bronze da Jú"
              width={720}
              height={1080}
              style={{ width: '100%', height: 'auto', maxHeight: '88vh', objectFit: 'contain', display: 'block' }}
            />
          </div>
        </div>
      )}

      {/* ASSISTENTE VIRTUAL ESPECIALISTA DO BRONZE DA JÚ */}
      <BronzeJuChat />
    </div>
  );
}
