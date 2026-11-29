import HomeGalleryClient from '@/components/HomeGalleryClient';
import JsonLd from '@/components/JsonLd';
import { WALLPAPERS } from '@/data/wallpapers';
import {
  SITE_URL,
  buildWebSiteJsonLd,
  buildImageGalleryJsonLd,
  buildFaqJsonLd,
} from '@/lib/seo';

export const metadata = {
  title: 'minimal.wall — Curated Minimalist 4K Wallpapers & Color Science',
  description:
    'Discover 1,368 curated minimalist 4K wallpapers for desktop, ultrawide, and mobile. Powered by CIELAB color matching, living device mockups, and instant device-cropped downloads.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'minimal.wall — Curated Visual Silence for Modern Setups',
    description:
      '1,368 curated 4K–8K minimalist wallpapers with CIELAB perceptual color discovery and 1-click crops for iPhone, Mac, and Ultrawide displays.',
    url: SITE_URL,
    siteName: 'minimal.wall',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/api/og?title=Curated+Visual+Silence&subtitle=1,368+Minimalist+4K+Wallpapers`,
        width: 1200,
        height: 630,
        alt: 'minimal.wall — Curated Minimalist 4K Wallpaper Collection',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'minimal.wall — Curated Visual Silence for Modern Setups',
    description:
      '1,368 curated 4K–8K minimalist wallpapers with CIELAB perceptual color discovery.',
    images: [
      `${SITE_URL}/api/og?title=Curated+Visual+Silence&subtitle=1,368+Minimalist+4K+Wallpapers`,
    ],
  },
};

export default function HomePage() {
  const structuredData = [
    buildWebSiteJsonLd(),
    buildImageGalleryJsonLd(WALLPAPERS, SITE_URL, 'minimal.wall — Curated 4K Wallpaper Gallery'),
    buildFaqJsonLd(),
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <HomeGalleryClient syncUrl={true} />
    </>
  );
}
