'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, X, Heart } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Header({
  searchQuery = '',
  onSearchChange,
  onOpenCommandPalette,
  favoritesCount = 0,
  favoritesOnly = false,
  onToggleFavoritesOnly,
  onResetHome,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const mobileInputRef = useRef(null);

  useEffect(() => {
    setLocalQuery(searchQuery);
    if (searchQuery) {
      setMobileSearchOpen(true);
    }
  }, [searchQuery]);

  const activeValue = onSearchChange ? searchQuery : localQuery;

  const handleInputChange = (val) => {
    setLocalQuery(val);
    if (onSearchChange) {
      onSearchChange(val);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!onSearchChange) {
      const q = activeValue.trim();
      router.push(q ? `/?q=${encodeURIComponent(q)}` : '/');
    }
  };

  const handleClear = () => {
    setLocalQuery('');
    if (onSearchChange) {
      onSearchChange('');
    }
  };

  const toggleMobileSearch = () => {
    if (mobileSearchOpen) {
      setMobileSearchOpen(false);
      handleClear();
    } else {
      setMobileSearchOpen(true);
      setTimeout(() => mobileInputRef.current?.focus(), 40);
    }
  };

  const isGalleryActive =
    pathname === '/' || pathname?.startsWith('/category') || pathname?.startsWith('/tag');
  const isExploreActive = pathname === '/explore';

  return (
    <div className="pill-header-wrapper">
      <header className="pill-header">
        {/* ==================== DESKTOP HEADER (>= 641px) ==================== */}
        <div className="desktop-header-inner">
          <div className="header-left">
            <Link
              href="/"
              onClick={() => onResetHome?.()}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 600,
                fontSize: '0.875rem',
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                flexShrink: 0,
              }}
            >
              <span className="brand-dot-live" />
              <span className="header-brand-text">minimal.wall</span>
            </Link>

            <nav aria-label="Primary navigation" style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
              <Link
                href="/"
                className="header-nav-link"
                style={{
                  fontSize: '0.75rem',
                  color: isGalleryActive ? 'var(--brand-soft-text)' : 'var(--text-muted)',
                  fontWeight: isGalleryActive ? 600 : 400,
                  transition: 'color 0.15s ease',
                }}
              >
                Gallery
              </Link>
              <Link
                href="/explore"
                className="header-nav-link"
                style={{
                  fontSize: '0.75rem',
                  color: isExploreActive ? 'var(--brand-soft-text)' : 'var(--text-muted)',
                  fontWeight: isExploreActive ? 600 : 400,
                  transition: 'color 0.15s ease',
                }}
              >
                Explore
              </Link>
            </nav>
          </div>

          <div className="header-right">
            <form onSubmit={handleFormSubmit} className="header-search-form" role="search">
              <Search
                size={13}
                style={{
                  position: 'absolute',
                  left: '11px',
                  color: 'var(--text-muted)',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="text"
                aria-label="Search wallpapers"
                placeholder="Search wallpapers..."
                value={activeValue}
                onChange={(e) => handleInputChange(e.target.value)}
                className="header-search-input"
              />
              {activeValue ? (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear search"
                  className="header-clear-btn"
                >
                  <X size={11} />
                </button>
              ) : onOpenCommandPalette ? (
                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  className="desktop-shortcut-badge"
                  title="Open Spotlight Command Palette (Cmd+K / Ctrl+K)"
                  aria-label="Open Spotlight Command Palette"
                >
                  ⌘K
                </button>
              ) : null}
            </form>

            <ThemeToggle />
          </div>
        </div>

        {/* ==================== MOBILE PHONE HEADER (<= 640px) ==================== */}
        <div className="mobile-header-inner">
          {!mobileSearchOpen ? (
            <Link
              href="/"
              onClick={() => onResetHome?.()}
              className="mobile-brand-group"
            >
              <span className="brand-dot-live" />
              <span className="mobile-brand-name">minimal.wall</span>
              <span className="mobile-brand-count">1.3k</span>
            </Link>
          ) : (
            <form
              onSubmit={handleFormSubmit}
              className="mobile-expanded-search"
              role="search"
            >
              <Search size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              <input
                ref={mobileInputRef}
                type="text"
                aria-label="Search wallpapers"
                placeholder="Search wallpapers, #tags..."
                value={activeValue}
                onChange={(e) => handleInputChange(e.target.value)}
                className="mobile-expanded-input"
              />
              {activeValue && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear search text"
                  style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}
                >
                  <X size={13} />
                </button>
              )}
            </form>
          )}

          <div className="mobile-header-actions">
            <button
              type="button"
              onClick={toggleMobileSearch}
              aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
              className={`mobile-icon-btn ${mobileSearchOpen ? 'mobile-icon-btn--active' : ''}`}
            >
              {mobileSearchOpen ? <X size={14} /> : <Search size={14} />}
            </button>

            <button
              type="button"
              onClick={() => {
                if (onToggleFavoritesOnly) {
                  onToggleFavoritesOnly(!favoritesOnly);
                } else {
                  router.push('/?saved=1');
                }
              }}
              aria-label="View saved favorites"
              className={`mobile-fav-pill ${favoritesOnly ? 'mobile-fav-pill--active' : ''}`}
            >
              <Heart
                size={13}
                fill={favoritesCount > 0 || favoritesOnly ? '#EF4444' : 'none'}
                color={favoritesCount > 0 || favoritesOnly ? '#EF4444' : 'currentColor'}
              />
              <span>{favoritesCount}</span>
            </button>

            <ThemeToggle />
          </div>
        </div>
      </header>
    </div>
  );
}
