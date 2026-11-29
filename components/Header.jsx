'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Header({ searchQuery = '', onSearchChange, onOpenCommandPalette }) {
  const pathname = usePathname();
  const router = useRouter();
  const [localQuery, setLocalQuery] = useState(searchQuery);

  useEffect(() => {
    setLocalQuery(searchQuery);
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

  const isGalleryActive = pathname === '/' || pathname?.startsWith('/category') || pathname?.startsWith('/tag');
  const isExploreActive = pathname === '/explore';

  return (
    <div className="pill-header-wrapper">
      <header className="pill-header">
        {/* Left: Brand Logo & Navigation */}
        <div className="header-left">
          <Link
            href="/"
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
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: 'var(--text-primary)',
                display: 'inline-block',
              }}
            />
            <span className="header-brand-text">minimal.wall</span>
          </Link>

          <nav aria-label="Primary navigation" style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
            <Link
              href="/"
              className="header-nav-link"
              style={{
                fontSize: '0.75rem',
                color: isGalleryActive ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: isGalleryActive ? 500 : 400,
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
                color: isExploreActive ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: isExploreActive ? 500 : 400,
                transition: 'color 0.15s ease',
              }}
            >
              Explore
            </Link>
          </nav>
        </div>

        {/* Right: Functional Search Input & Aligned Theme Toggle */}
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
                style={{
                  position: 'absolute',
                  right: '8px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--bg-surface)',
                }}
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
      </header>
    </div>
  );
}
