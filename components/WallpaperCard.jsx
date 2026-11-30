'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Heart, ChevronRight } from 'lucide-react';
import { getWallpaperAltText } from '@/lib/seo';

const MASONRY_HEIGHTS = ['260px', '310px', '238px', '290px'];

export default function WallpaperCard({
  wallpaper,
  index = 0,
  onSelect,
  isFavorite = false,
  onToggleFavorite,
  density = 'balanced', // 'dense' | 'balanced' | 'editorial'
  variant = 'default', // 'default' | 'mobile-masonry' | 'mobile-immersive'
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimerRef = useRef(null);

  const primaryHex = wallpaper.dominantColors?.[0]?.hex || '#00638E';

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    hoverTimerRef.current = setTimeout(() => {
      if (wallpaper?.urls?.preview && typeof window !== 'undefined') {
        const prefetchImg = new Image();
        prefetchImg.src = wallpaper.urls.preview;
      }
    }, 140);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
  };

  const isAboveFold = index < 8;
  const isMasonry = variant === 'mobile-masonry';
  const isImmersive = variant === 'mobile-immersive';

  const cardSizeStyle = isMasonry
    ? { height: MASONRY_HEIGHTS[index % MASONRY_HEIGHTS.length], borderRadius: '16px' }
    : isImmersive
    ? { height: '410px', borderRadius: '22px' }
    : { aspectRatio: '16 / 10', borderRadius: '12px' };

  const primaryTag = wallpaper.tags?.[0]
    ? `#${wallpaper.tags[0].replace(/^#/, '')}`
    : wallpaper.category;

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="wallpaper-card-contain"
      style={{
        position: 'relative',
        width: '100%',
        minWidth: 0,
        overflow: 'hidden',
        backgroundColor: `${primaryHex}26`,
        border: isHovered ? `1px solid ${primaryHex}88` : '1px solid var(--border-subtle)',
        cursor: 'pointer',
        boxShadow: isHovered ? `0 14px 34px -4px ${primaryHex}44` : 'var(--card-shadow)',
        transform: isHovered ? 'translateY(-3px)' : 'none',
        transition:
          'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease',
        ...cardSizeStyle,
      }}
    >
      {/* Semantic Crawlable & Interactive Card Link */}
      <Link
        href={`/wallpaper/${wallpaper.slug}`}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && onSelect) {
            e.preventDefault();
            onSelect(wallpaper);
          }
        }}
        aria-label={`View ${wallpaper.title}`}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
        }}
      />

      {/* Optimized Image */}
      <img
        src={wallpaper.urls.thumbnail}
        alt={getWallpaperAltText(wallpaper)}
        title={`${wallpaper.title} (${wallpaper.resolutionBadge || '4K'})`}
        loading={isAboveFold ? 'eager' : 'lazy'}
        fetchPriority={isAboveFold ? 'high' : 'low'}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: isLoaded ? 'none' : 'blur(8px)',
          opacity: isLoaded ? 1 : 0.45,
          transform: isHovered ? 'scale(1.03)' : 'scale(1.0)',
          transition:
            'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), filter 0.3s ease, opacity 0.25s ease',
        }}
      />

      {/* Top Floating Actions & Aspect Ratio Badges */}
      <div
        className="card-top-overlay"
        style={{
          position: 'absolute',
          top: isImmersive ? '14px' : '10px',
          left: isImmersive ? '14px' : '10px',
          right: isImmersive ? '14px' : '10px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: isMasonry || isImmersive || isHovered || isFavorite ? 1 : 0,
          transition: 'opacity 0.2s ease',
          pointerEvents: isMasonry || isImmersive || isHovered || isFavorite ? 'auto' : 'none',
          zIndex: 2,
        }}
      >
        <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
          {!isMasonry && (
            <span
              className="mono-tag"
              style={{
                padding: '0.2rem 0.55rem',
                borderRadius: '999px',
                background: 'rgba(15, 15, 18, 0.62)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#fff',
                fontSize: '0.625rem',
                letterSpacing: '0.04em',
              }}
            >
              {wallpaper.resolutionBadge}
            </span>
          )}
          {wallpaper.dimensions?.aspectRatio && (
            <span
              className="mono-tag"
              style={{
                padding: isMasonry ? '0.18rem 0.45rem' : '0.2rem 0.5rem',
                borderRadius: isMasonry ? '6px' : '999px',
                background: 'rgba(15, 15, 18, 0.52)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: 'rgba(255, 255, 255, 0.88)',
                fontSize: isMasonry ? '0.5625rem' : '0.625rem',
              }}
            >
              {wallpaper.dimensions.aspectRatio}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(wallpaper.id);
          }}
          aria-label="Favorite"
          style={{
            width: isMasonry ? '28px' : '32px',
            height: isMasonry ? '28px' : '32px',
            borderRadius: '50%',
            background: 'rgba(15, 15, 18, 0.62)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isFavorite ? '#EF4444' : '#fff',
            cursor: 'pointer',
          }}
        >
          <Heart size={isMasonry ? 13 : 14} fill={isFavorite ? '#EF4444' : 'none'} />
        </button>
      </div>

      {/* Bottom Metadata Scrim */}
      {isMasonry ? (
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '1.5rem 0.65rem 0.6rem',
            background:
              'linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.45) 55%, transparent 100%)',
            color: '#fff',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          <h3
            style={{
              fontSize: '0.78125rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {wallpaper.title}
          </h3>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '0.15rem',
            }}
          >
            <span
              style={{
                fontSize: '0.625rem',
                fontFamily: 'var(--font-mono)',
                color: 'rgba(255, 255, 255, 0.72)',
              }}
            >
              {primaryTag}
            </span>
            <span
              style={{
                width: '9px',
                height: '9px',
                borderRadius: '50%',
                backgroundColor: primaryHex,
                border: '1px solid rgba(255, 255, 255, 0.35)',
              }}
            />
          </div>
        </div>
      ) : isImmersive ? (
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '2.25rem 1rem 1rem',
            background:
              'linear-gradient(to top, rgba(0, 0, 0, 0.94) 0%, rgba(0, 0, 0, 0.58) 60%, transparent 100%)',
            color: '#fff',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <span
                className="mono-tag"
                style={{ fontSize: '0.625rem', color: 'rgba(255, 255, 255, 0.68)' }}
              >
                {wallpaper.category}
              </span>
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  marginTop: '0.1rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {wallpaper.title}
              </h3>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginTop: '0.4rem' }}>
                {wallpaper.tags?.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '0.15rem 0.45rem',
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.14)',
                      backdropFilter: 'blur(4px)',
                      fontSize: '0.625rem',
                      fontFamily: 'var(--font-mono)',
                      color: '#f4f4f5',
                    }}
                  >
                    #{tag.replace(/^#/, '')}
                  </span>
                ))}
              </div>
            </div>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem',
                padding: '0.42rem 0.78rem',
                borderRadius: '999px',
                background: '#FFFFFF',
                color: '#141414',
                fontSize: '0.75rem',
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              <span>Preview</span>
              <ChevronRight size={13} />
            </span>
          </div>
        </div>
      ) : (
        <div
          className="card-bottom-overlay"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '1.25rem 1rem 0.75rem',
            background:
              'linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.4) 60%, transparent 100%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.25s ease',
            color: '#fff',
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <h3
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                }}
              >
                {wallpaper.title}
              </h3>
              <div
                className="mono-tag"
                style={{
                  fontSize: '0.625rem',
                  color: 'rgba(255, 255, 255, 0.75)',
                  marginTop: '0.15rem',
                }}
              >
                {wallpaper.category} {wallpaper.natureType ? `• ${wallpaper.natureType}` : ''} •{' '}
                {wallpaper.colorFamily}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '4px' }}>
              {wallpaper.dominantColors?.slice(0, 3).map((c, i) => (
                <span
                  key={i}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: c.hex,
                    border: '1px solid rgba(255, 255, 255, 0.4)',
                  }}
                />
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              height: '3px',
              borderRadius: '2px',
              overflow: 'hidden',
              width: '100%',
              opacity: 0.85,
            }}
          >
            {wallpaper.dominantColors?.map((c, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: c.hex,
                  width: `${Math.round(c.weight * 100)}%`,
                  height: '100%',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
