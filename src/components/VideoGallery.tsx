import React from 'react';
import { getVideos, type VideoRow } from '@/lib/db';

function getYouTubeID(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

interface VideoGalleryProps {
  tipoCliente?: string;
  title?: string;
  subtitle?: string;
  accentColor?: string;
}

export default async function VideoGallery({
  tipoCliente = 'A',
  title = 'Demonstração em Vídeo & Propagandas do Segmento',
  subtitle = 'Assista aos vídeos e demonstrações de automação com inteligência artificial desenvolvidos para este nicho.',
  accentColor = 'var(--secondary, #D4AF37)',
}: VideoGalleryProps) {
  let videos: VideoRow[] = [];
  try {
    videos = await getVideos(tipoCliente);
  } catch (e) {
    console.error('VideoGallery: DB connection failed, skipping.', (e as Error).message);
    return null;
  }

  if (!videos || videos.length === 0) {
    return null;
  }

  const ytIds = videos
    .map((vid) => getYouTubeID(vid.link))
    .filter((id): id is string => Boolean(id));

  if (ytIds.length === 0) return null;

  const firstVideo = ytIds[0];
  const playlistParam = ytIds.length > 1 ? ytIds.join(',') : firstVideo;

  return (
    <section
      id="videos-demonstracao"
      style={{
        padding: '5rem 1.5rem',
        backgroundColor: 'var(--surface-container-low, #141013)',
        scrollMarginTop: '80px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span
            className="label-sm"
            style={{
              color: accentColor,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontWeight: 700,
            }}
          >
            Demonstração Audiovisual • IA & Automação
          </span>
          <h2
            className="display-lg"
            style={{
              marginTop: '0.5rem',
              marginBottom: '0.75rem',
              fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
              color: 'var(--on-surface, #FAF6F0)',
            }}
          >
            {title}
          </h2>
          <p
            className="body-md"
            style={{
              opacity: 0.85,
              maxWidth: '680px',
              margin: '0 auto',
              color: 'var(--on-surface-variant, #DFD7CE)',
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* Player em Loop e Autoplay Automático */}
        <div
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            height: 'clamp(380px, 62vh, 600px)',
            backgroundColor: '#000',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid rgba(212, 175, 55, 0.25)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
          }}
        >
          <iframe
            loading="lazy"
            style={{ width: '100%', height: '100%', border: 'none' }}
            src={`https://www.youtube.com/embed/${firstVideo}?autoplay=1&mute=1&loop=1&playlist=${playlistParam}&controls=1&rel=0&playsinline=1`}
            title="Demonstração em Vídeo Domino Automate"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Indicadores de playlist */}
        {ytIds.length > 1 && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '0.75rem',
              marginTop: '1.5rem',
              flexWrap: 'wrap',
            }}
          >
            {ytIds.map((id, index) => (
              <span
                key={id}
                style={{
                  fontSize: '0.8rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: '20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: 'var(--on-surface, #FAF6F0)',
                }}
              >
                Vídeo {index + 1} de {ytIds.length} (Loop Automático)
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
