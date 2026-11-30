import Link from 'next/link';
import { ChevronDown, ArrowUpRight, Compass, HelpCircle } from 'lucide-react';
import { CATEGORY_SEO, FAQ_ITEMS } from '@/lib/seo';
import { POPULAR_TAGS } from '@/lib/filters';

export default function SeoFaqSection() {
  const categories = Object.values(CATEGORY_SEO);

  return (
    <section
      id="collections-faq"
      aria-label="Curated collections directory and frequently asked questions"
      className="seo-faq-shell"
    >
      {/* Part 1: Programmatic SEO Hub Directory */}
      <div className="seo-directory-card">
        <div className="seo-section-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
            <Compass size={16} style={{ color: 'var(--brand-soft-text)', flexShrink: 0 }} />
            <h2 className="seo-section-heading">Browse by Aesthetic &amp; Setup Theme</h2>
          </div>
          <Link href="/explore" className="seo-explore-link">
            <span>View All Anthologies</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>

        <p className="seo-section-desc">
          Dedicated 4K collections curated for clean workspaces, OLED phones, Linux ricing setups, and ultrawide monitors.
        </p>

        {/* Category Hubs */}
        <div className="seo-hub-grid">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="seo-hub-item"
            >
              <div className="seo-hub-text">
                <div className="seo-hub-name">{cat.name}</div>
                <div className="seo-hub-sub">{cat.headline}</div>
              </div>
              <ArrowUpRight size={14} className="seo-hub-arrow" />
            </Link>
          ))}
        </div>

        {/* Tag Hubs */}
        <div className="seo-tag-directory">
          <span
            className="mono-tag seo-tag-dir-label"
            style={{ color: 'var(--text-muted)', fontSize: '0.625rem', marginRight: '0.25rem' }}
          >
            TAG ARCHIVES:
          </span>
          {POPULAR_TAGS.map((tag) => (
            <Link key={tag} href={`/tag/${tag}`} className="seo-tag-pill">
              #{tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Part 2: Semantic Overview & FAQ Accordion */}
      <div className="seo-faq-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', minWidth: 0 }}>
          <HelpCircle size={16} style={{ color: 'var(--brand-soft-text)', flexShrink: 0 }} />
          <h2 className="seo-section-heading">Frequently Asked Questions</h2>
        </div>
        <p className="seo-section-desc" style={{ marginBottom: '1.25rem' }}>
          Everything you need to know about resolution formats, perceptual color matching, and device downloads.
        </p>

        <div className="seo-faq-list">
          {FAQ_ITEMS.map((item, idx) => (
            <details key={idx} className="seo-faq-item" open={idx === 0}>
              <summary className="seo-faq-question">
                <span>{item.q}</span>
                <ChevronDown size={15} className="seo-faq-chevron" />
              </summary>
              <div className="seo-faq-answer">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
