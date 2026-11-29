import { getAllWallpapers } from '@/lib/wallpapers';
import { SITE_URL, CATEGORY_SEO } from '@/lib/seo';
import { POPULAR_TAGS } from '@/lib/filters';

export default async function sitemap() {
  const wallpapers = await getAllWallpapers();
  const now = new Date();

  const staticUrls = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/explore`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  const categoryUrls = Object.keys(CATEGORY_SEO).map((cat) => ({
    url: `${SITE_URL}/category/${cat}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const tagUrls = POPULAR_TAGS.map((tag) => ({
    url: `${SITE_URL}/tag/${tag}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const wallpaperUrls = wallpapers.map((w) => ({
    url: `${SITE_URL}/wallpaper/${w.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticUrls, ...categoryUrls, ...tagUrls, ...wallpaperUrls];
}
