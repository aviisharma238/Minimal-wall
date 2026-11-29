import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import HomeGalleryClient from '@/components/HomeGalleryClient';
import JsonLd from '@/components/JsonLd';
import { WALLPAPERS } from '@/data/wallpapers';
import { POPULAR_TAGS, matchesTag } from '@/lib/filters';
import {
  SITE_URL,
  getTagSeo,
  buildImageGalleryJsonLd,
  buildBreadcrumbJsonLd,
} from '@/lib/seo';

export async function generateStaticParams() {
  return POPULAR_TAGS.map((tag) => ({ tag }));
}

export async function generateMetadata({ params }) {
  const seo = getTagSeo(params.tag);
  const matching = WALLPAPERS.filter((w) => matchesTag(w, seo.tag));
  if (matching.length === 0) return { title: 'Tag Not Found' };

  const url = `${SITE_URL}/tag/${encodeURIComponent(seo.tag)}`;
  const ogImg = `${SITE_URL}/api/og?title=${encodeURIComponent('#' + seo.tag)}&subtitle=${encodeURIComponent(`${matching.length} Minimalist 4K Wallpapers`)}`;

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${seo.title} | minimal.wall`,
      description: seo.description,
      url,
      type: 'website',
      images: [{ url: ogImg, width: 1200, height: 630, alt: seo.headline }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [ogImg],
    },
  };
}

export default function TagHubPage({ params }) {
  const seo = getTagSeo(params.tag);
  const matching = WALLPAPERS.filter((w) => matchesTag(w, seo.tag));
  if (matching.length === 0) notFound();

  const pageUrl = `${SITE_URL}/tag/${encodeURIComponent(seo.tag)}`;

  const jsonLd = [
    buildImageGalleryJsonLd(matching, pageUrl, seo.headline),
    buildBreadcrumbJsonLd([
      { name: 'Home', url: SITE_URL },
      { name: `#${seo.tag}`, url: pageUrl },
    ]),
  ];

  const hubBanner = (
    <header className="hub-hero">
      <nav
        aria-label="Breadcrumb"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.78125rem',
          color: 'var(--text-muted)',
          marginBottom: '0.65rem',
        }}
      >
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            color: 'var(--text-secondary)',
          }}
        >
          <ArrowLeft size={14} />
          <span>All Collections</span>
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>#{seo.tag}</span>
      </nav>

      <div className="mono-tag" style={{ color: 'var(--text-muted)', fontSize: '0.625rem' }}>
        TAG ARCHIVE • {matching.length} WALLPAPERS
      </div>
      <h1 className="hub-title">{seo.headline}</h1>
      <p className="hub-desc">{seo.description}</p>
    </header>
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeGalleryClient
        initialTag={seo.tag}
        syncUrl={false}
        hubBanner={hubBanner}
      />
    </>
  );
}
