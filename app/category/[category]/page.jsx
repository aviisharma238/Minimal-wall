import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import HomeGalleryClient from '@/components/HomeGalleryClient';
import JsonLd from '@/components/JsonLd';
import { WALLPAPERS } from '@/data/wallpapers';
import {
  SITE_URL,
  CATEGORY_SEO,
  buildImageGalleryJsonLd,
  buildBreadcrumbJsonLd,
} from '@/lib/seo';

export async function generateStaticParams() {
  return Object.keys(CATEGORY_SEO).map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const cat = CATEGORY_SEO[params.category?.toLowerCase()];
  if (!cat) return { title: 'Collection Not Found' };

  const url = `${SITE_URL}/category/${cat.id}`;
  const ogImg = `${SITE_URL}/api/og?title=${encodeURIComponent(cat.name)}&subtitle=${encodeURIComponent(cat.headline)}`;

  return {
    title: cat.title,
    description: cat.description,
    keywords: cat.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${cat.title} | minimal.wall`,
      description: cat.description,
      url,
      type: 'website',
      images: [{ url: ogImg, width: 1200, height: 630, alt: cat.headline }],
    },
    twitter: {
      card: 'summary_large_image',
      title: cat.title,
      description: cat.description,
      images: [ogImg],
    },
  };
}

export default function CategoryHubPage({ params }) {
  const catKey = params.category?.toLowerCase();
  const cat = CATEGORY_SEO[catKey];
  if (!cat) notFound();

  const matching = WALLPAPERS.filter((w) => w.category === cat.id);
  const pageUrl = `${SITE_URL}/category/${cat.id}`;

  const jsonLd = [
    buildImageGalleryJsonLd(matching, pageUrl, cat.headline),
    buildBreadcrumbJsonLd([
      { name: 'Home', url: SITE_URL },
      { name: cat.name, url: pageUrl },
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
        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{cat.name}</span>
      </nav>

      <div className="mono-tag" style={{ color: 'var(--text-muted)', fontSize: '0.625rem' }}>
        CURATED COLLECTION • {matching.length} WALLPAPERS
      </div>
      <h1 className="hub-title">{cat.headline}</h1>
      <p className="hub-desc">{cat.description}</p>
    </header>
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeGalleryClient
        initialCategory={cat.id}
        syncUrl={false}
        hubBanner={hubBanner}
      />
    </>
  );
}
