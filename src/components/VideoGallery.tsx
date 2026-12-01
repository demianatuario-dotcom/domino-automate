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

        {/* Player em Loop e Autoplay Automático - Formato 9:16 (Shorts) */}
        <div
          style={{
            maxWidth: '380px',
            width: '100%',
            aspectRatio: '9/16',
            margin: '0 auto',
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
            src={`https://www.youtube-nocookie.com/embed/${firstVideo}?autoplay=1&mute=1&loop=1&playlist=${firstVideo}&controls=1&rel=0&playsinline=1&enablejsapi=1`}
            title="Demonstração em Vídeo Domino Automate"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
          <a
            href={`https://www.youtube.com/watch?v=${firstVideo}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.85rem',
              color: accentColor,
              textDecoration: 'none',
              padding: '0.45rem 1rem',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              transition: 'all 0.2s ease',
            }}
          >
            <span>Assistir no YouTube</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
