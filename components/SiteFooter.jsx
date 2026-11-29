import Link from 'next/link';

export default function SiteFooter({ totalCount = 1368 }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 600,
                fontSize: '0.9375rem',
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                marginBottom: '0.65rem',
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--text-primary)',
                }}
              />
              <span>minimal.wall</span>
            </Link>
            <p className="footer-desc">
              Adaptive minimalist wallpaper gallery powered by CIELAB color science, edge CDN delivery, and living device mockups.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="footer-links-col">
            <div className="mono-tag footer-col-title">COLLECTIONS</div>
            <ul className="footer-link-list">
              <li><Link href="/category/anime">Anime &amp; Japan</Link></li>
              <li><Link href="/category/cyberpunk">Cyberpunk &amp; Neon</Link></li>
              <li><Link href="/category/nord">Nord Aesthetic</Link></li>
              <li><Link href="/category/oled">OLED Pure Black</Link></li>
              <li><Link href="/category/nature">Minimalist Nature</Link></li>
            </ul>
          </div>

          {/* Explore & Tags Column */}
          <div className="footer-links-col">
            <div className="mono-tag footer-col-title">DISCOVERY</div>
            <ul className="footer-link-list">
              <li><Link href="/explore">Curated Anthologies</Link></li>
              <li><Link href="/tag/tokyonight">#tokyonight</Link></li>
              <li><Link href="/tag/samurai">#samurai</Link></li>
              <li><Link href="/tag/astronaut">#astronaut</Link></li>
              <li><a href="/sitemap.xml">XML Sitemap</a></li>
            </ul>
          </div>

          {/* Power Shortcuts Column */}
          <div className="footer-shortcuts-col">
            <div className="mono-tag footer-col-title">SHORTCUTS</div>
            <ul className="footer-shortcut-list">
              <li><kbd>⌘K</kbd> <span>Spotlight Search</span></li>
              <li><kbd>R</kbd> <span>Surprise Random Wallpaper</span></li>
              <li><kbd>M</kbd> <span>Toggle Mac / iPhone Frame</span></li>
              <li><kbd>F</kbd> <span>Bookmark to Favorites</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="mono-tag" style={{ color: 'var(--text-muted)', fontSize: '0.6875rem' }}>
            MINIMAL.WALL — ADAPTIVE VISUAL PLATFORM • {totalCount.toLocaleString()} CURATED 4K ARTWORKS
          </p>
        </div>
      </div>
    </footer>
  );
}
