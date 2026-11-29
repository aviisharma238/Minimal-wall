'use client';

import { useMemo } from 'react';
import WallpaperCard from './WallpaperCard';
import { RotateCcw, LayoutGrid, Grid3X3, Columns2, Image as ImageIcon } from 'lucide-react';

export default function WallpaperGrid({
  wallpapers = [],
  onSelectWallpaper,
  favoriteIds = [],
  onToggleFavorite,
  onResetFilters,
  density = 'balanced',
  onDensityChange,
  mobileColumns = 2,
}) {
  const favSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const masonryColumns = useMemo(() => {
    const col1 = [];
    const col2 = [];
    wallpapers.forEach((item, idx) => {
      if (idx % 2 === 0) col1.push({ item, idx });
      else col2.push({ item, idx });
    });
    return [col1, col2];
  }, [wallpapers]);

  if (wallpapers.length === 0) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '5rem 1.25rem',
          margin: '1rem 0 3rem',
          borderRadius: '20px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '14px',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            marginBottom: '0.85rem',
          }}
        >
          <ImageIcon size={20} />
        </div>
        <p style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--text-primary)' }}>
          No wallpapers match your selected filters.
        </p>
        <p
          className="mono-tag"
          style={{
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            marginTop: '0.4rem',
            marginBottom: '1.35rem',
          }}
        >
          Try clearing active tag/color filters or widening ΔE tolerance.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.65rem 1.25rem',
              borderRadius: '999px',
              background: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              fontSize: '0.8125rem',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={14} />
            <span>Clear All Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div style={{ width: '100%', minWidth: 0 }}>
      {/* Desktop Grid View (> 640px) */}
      <div className="desktop-grid-shell">
        {onDensityChange && (
          <div
            className="density-switcher-bar"
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              marginBottom: '1rem',
              gap: '0.5rem',
            }}
          >
            <span className="mono-tag" style={{ color: 'var(--text-muted)', fontSize: '0.625rem' }}>
              GRID DENSITY:
            </span>
            <div
              style={{
                display: 'inline-flex',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '2px',
              }}
            >
              <button
                type="button"
                onClick={() => onDensityChange('dense')}
                title="Dense Grid (4-5 columns)"
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '6px',
                  background: density === 'dense' ? 'var(--bg-surface-elevated)' : 'transparent',
                  color: density === 'dense' ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                <Grid3X3 size={14} />
              </button>
              <button
                type="button"
                onClick={() => onDensityChange('balanced')}
                title="Balanced Grid (3-4 columns)"
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '6px',
                  background: density === 'balanced' ? 'var(--bg-surface-elevated)' : 'transparent',
                  color: density === 'balanced' ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                <LayoutGrid size={14} />
              </button>
              <button
                type="button"
                onClick={() => onDensityChange('editorial')}
                title="Editorial Grid (2 columns)"
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '6px',
                  background: density === 'editorial' ? 'var(--bg-surface-elevated)' : 'transparent',
                  color: density === 'editorial' ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                <Columns2 size={14} />
              </button>
            </div>
          </div>
        )}

        <div className={`wallpaper-grid wallpaper-grid--${density}`}>
          {wallpapers.map((wallpaper, idx) => (
            <WallpaperCard
              key={wallpaper.id}
              wallpaper={wallpaper}
              index={idx}
              onSelect={onSelectWallpaper}
              isFavorite={favSet.has(wallpaper.id)}
              onToggleFavorite={onToggleFavorite}
              density={density}
              variant="default"
            />
          ))}
        </div>
      </div>

      {/* Mobile Phone Grid View (<= 640px): 2-Col Staggered Masonry OR 1-Col Immersive */}
      <div className="mobile-grid-shell">
        {mobileColumns === 2 ? (
          <div className="mobile-masonry-grid">
            {masonryColumns.map((col, colIdx) => (
              <div key={colIdx} className="mobile-masonry-col">
                {col.map(({ item, idx }) => (
                  <WallpaperCard
                    key={item.id}
                    wallpaper={item}
                    index={idx}
                    onSelect={onSelectWallpaper}
                    isFavorite={favSet.has(item.id)}
                    onToggleFavorite={onToggleFavorite}
                    variant="mobile-masonry"
                  />
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="mobile-immersive-list">
            {wallpapers.map((item, idx) => (
              <WallpaperCard
                key={item.id}
                wallpaper={item}
                index={idx}
                onSelect={onSelectWallpaper}
                isFavorite={favSet.has(item.id)}
                onToggleFavorite={onToggleFavorite}
                variant="mobile-immersive"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
