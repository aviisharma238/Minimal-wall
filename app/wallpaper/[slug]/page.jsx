import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import PaletteInspector from '@/components/PaletteInspector';
import SiteFooter from '@/components/SiteFooter';
import MobileBottomNav from '@/components/MobileBottomNav';
import JsonLd from '@/components/JsonLd';
import { getWallpaperBySlug, getRelatedWallpapers, getAllWallpapers } from '@/lib/wallpapers';
import {
  SITE_URL,
  CATEGORY_SEO,
  getWallpaperAltText,
  buildWallpaperJsonLd,
  buildBreadcrumbJsonLd,
} from '@/lib/seo';
import { ArrowLeft, Download, Sparkles, Monitor, Smartphone } from 'lucide-react';

export async function generateStaticParams() {
  const wallpapers = await getAllWallpapers();
  return wallpapers.map((w) => ({
    slug: w.slug,
  }));
}

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const wallpaper = await getWallpaperBySlug(params.slug);
  if (!wallpaper) return { title: 'Wallpaper Not Found' };

  const title = `${wallpaper.title} — Minimal ${wallpaper.resolutionBadge || '4K'} Aesthetic Wallpaper`;
  const description = `Download ${wallpaper.title} minimal wallpaper in ${wallpaper.resolutionBadge}. Style: ${wallpaper.category}. Color palette: ${wallpaper.colorFamily}. Optimized for desktop, ultrawide, and mobile displays.`;
  const imgUrl = wallpaper.urls.preview || wallpaper.urls.original || wallpaper.urls.thumbnail;
  const altText = getWallpaperAltText(wallpaper);

  return {
    title,
    description,
    keywords: [wallpaper.title, ...(wallpaper.tags || []), `${wallpaper.category} wallpaper 4k`, 'minimalist wallpaper'],
    alternates: {
      canonical: `${SITE_URL}/wallpaper/${wallpaper.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/wallpaper/${wallpaper.slug}`,
      siteName: 'minimal.wall',
      type: 'article',
      images: [
        {
          url: imgUrl,
          width: wallpaper.dimensions?.width || 1920,
          height: wallpaper.dimensions?.height || 1080,
          alt: altText,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imgUrl],
    },
  };
}

export default async function WallpaperDetailPage({ params }) {
  const wallpaper = await getWallpaperBySlug(params.slug);
  if (!wallpaper) notFound();

  const related = await getRelatedWallpapers(wallpaper, 8);
  const categoryName = CATEGORY_SEO[wallpaper.category]?.name || wallpaper.category;

  const jsonLd = [
    buildWallpaperJsonLd(wallpaper),
    buildBreadcrumbJsonLd([
      { name: 'Home', url: SITE_URL },
      { name: categoryName, url: `${SITE_URL}/category/${wallpaper.category}` },
      { name: wallpaper.title, url: `${SITE_URL}/wallpaper/${wallpaper.slug}` },
    ]),
  ].filter(Boolean);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <JsonLd data={jsonLd} />
      <Header />

      <main className="container main-content" style={{ paddingBottom: '5rem' }}>
        {/* Semantic Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'color 0.15s ease',
            }}
          >
            <ArrowLeft size={15} />
            <span>Gallery</span>
          </Link>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <Link href={`/category/${wallpaper.category}`} style={{ color: 'var(--text-secondary)' }}>
            {categoryName}
          </Link>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{wallpaper.title}</span>
        </nav>

        {/* Hero Wallpaper Preview Container */}
        <div
          style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            boxShadow: 'var(--card-shadow)',
            marginBottom: '2rem',
          }}
        >
          <img
            src={wallpaper.urls.preview || wallpaper.urls.original}
            alt={getWallpaperAltText(wallpaper)}
            title={`${wallpaper.title} (${wallpaper.dimensions?.width}×${wallpaper.dimensions?.height})`}
            style={{
              width: '100%',
              maxHeight: '75vh',
              objectFit: 'contain',
              display: 'block',
              margin: '0 auto',
            }}
          />
        </div>

        {/* Metadata, Palette & Download Action Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '2rem',
            alignItems: 'start',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {/* Left Column: Details */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <h1 style={{ fontSize: '1.75rem', fontWeight: 600, letterSpacing: '-0.02em' }}>
                {wallpaper.title}
              </h1>
              <span
                className="mono-tag"
                style={{
                  padding: '0.2rem 0.6rem',
                  borderRadius: '6px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {wallpaper.resolutionBadge}
              </span>
            </div>

            <div
              className="mono-tag"
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.75rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1rem',
              }}
            >
              <Link href={`/category/${wallpaper.category}`}>STYLE: {wallpaper.category?.toUpperCase()}</Link>
              {wallpaper.natureType && <span>• NATURE: {wallpaper.natureType?.toUpperCase()}</span>}
              <span>• RATIO: {wallpaper.dimensions?.aspectRatio}</span>
              <span>• {wallpaper.dimensions?.width}×{wallpaper.dimensions?.height}</span>
            </div>

            {/* Clickable SEO Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.75rem' }}>
              {wallpaper.tags?.map((tag) => (
                <Link
                  key={tag}
                  href={`/tag/${encodeURIComponent(tag)}`}
                  style={{
                    padding: '0.25rem 0.6rem',
                    borderRadius: '6px',
                    background: 'var(--bg-surface-elevated)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Palette & Direct Download */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '14px',
              padding: '1.25rem',
            }}
          >
            <PaletteInspector dominantColors={wallpaper.dominantColors} />

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="mono-tag" style={{ color: 'var(--text-muted)', fontSize: '0.625rem', marginBottom: '0.15rem' }}>
                DEVICE DOWNLOAD FORMATS
              </div>

              {/* 1. PC Desktop 4K Button */}
              <a
                href={
                  wallpaper.urls.original?.startsWith('https://ik.imagekit.io')
                    ? `${wallpaper.urls.original}?tr=w-3840,h-2160,fo-auto,q-95,f-auto`
                    : wallpaper.urls.original
                }
                target="_blank"
                rel="noopener noreferrer"
                download={`${wallpaper.slug}-pc-4k.jpg`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  background: 'var(--brand-primary)',
                  color: 'var(--brand-on-primary)',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  boxShadow: '0 6px 18px -4px var(--brand-glow)',
                  transition: 'opacity 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Monitor size={16} />
                  <span>Download for PC Desktop</span>
                </div>
                <span className="mono-tag" style={{ fontSize: '0.625rem', opacity: 0.85 }}>4K 16:9</span>
              </a>

              {/* 2. Mobile Phone Button */}
              <a
                href={
                  wallpaper.urls.original?.startsWith('https://ik.imagekit.io')
                    ? `${wallpaper.urls.original}?tr=w-1170,h-2532,fo-auto,q-95,f-auto`
                    : wallpaper.urls.original
                }
                target="_blank"
                rel="noopener noreferrer"
                download={`${wallpaper.slug}-mobile.jpg`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.65rem 1rem',
                  borderRadius: '10px',
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  transition: 'var(--transition-smooth)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Smartphone size={16} style={{ color: 'var(--text-secondary)' }} />
                  <span>Download for Phone</span>
                </div>
                <span className="mono-tag" style={{ fontSize: '0.625rem', color: 'var(--text-muted)' }}>9:16</span>
              </a>

              {/* 3. Original Master File */}
              <a
                href={wallpaper.urls.original}
                target="_blank"
                rel="noopener noreferrer"
                download={`${wallpaper.slug}.png`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.65rem 1rem',
                  borderRadius: '10px',
                  background: 'transparent',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.8125rem',
                  fontWeight: 400,
                  transition: 'color 0.15s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Download size={15} />
                  <span>Original Master File</span>
                </div>
                <span className="mono-tag" style={{ fontSize: '0.625rem', color: 'var(--text-muted)' }}>{wallpaper.resolutionBadge}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Similar Wallpapers in Bottom */}
        {related.length > 0 && (
          <div style={{ marginTop: '3.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Sparkles size={16} style={{ color: 'var(--brand-soft-text)' }} />
              <h2 style={{ fontSize: '1.15rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
                Similar Wallpapers
              </h2>
              <span
                className="mono-tag"
                style={{ color: 'var(--text-muted)', fontSize: '0.6875rem' }}
              >
                ({related.length} MATCHES)
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
                gap: '1.25rem',
              }}
            >
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/wallpaper/${item.slug || item.id}`}
                  style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    aspectRatio: '16 / 10',
                    display: 'block',
                    position: 'relative',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  <img
                    src={item.urls.thumbnail}
                    alt={getWallpaperAltText(item)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '0.75rem 0.85rem',
                      background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                      color: '#fff',
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                    }}
                  >
                    {item.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
      <MobileBottomNav />
    </div>
  );
}
