import { getAllWallpapers } from '@/lib/wallpapers';
import { SITE_URL, getWallpaperAltText } from '@/lib/seo';

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toAbsoluteUrl(url = '') {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export async function GET() {
  const wallpapers = await getAllWallpapers();

  const urlNodes = wallpapers
    .map((w) => {
      const pageLoc = escapeXml(`${SITE_URL}/wallpaper/${w.slug}`);
      const imgLoc = escapeXml(
        toAbsoluteUrl(w.urls?.preview || w.urls?.original || w.urls?.thumbnail)
      );
      const imgTitle = escapeXml(`${w.title} (${w.resolutionBadge || '4K'})`);
      const imgCaption = escapeXml(getWallpaperAltText(w));

      return `  <url>
    <loc>${pageLoc}</loc>
    <image:image>
      <image:loc>${imgLoc}</image:loc>
      <image:title>${imgTitle}</image:title>
      <image:caption>${imgCaption}</image:caption>
    </image:image>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=43200',
    },
  });
}
