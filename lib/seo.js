/**
 * Centralized SEO & Structured Data Architecture
 * Single source of truth for canonical URLs, programmatic SEO hub metadata,
 * semantic image alt texts, and Schema.org JSON-LD payloads.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://minimal-wall.vercel.app';

export const SITE_NAME = 'minimal.wall';

export const CATEGORY_SEO = {
  nature: {
    id: 'nature',
    name: 'Nature',
    headline: 'Minimalist Nature Wallpapers (4K & 8K)',
    title: 'Minimalist Nature Wallpapers 4K — Mountains, Oceans & Forests',
    description:
      'Download serene 4K minimalist nature wallpapers featuring alpine summits, coastal horizons, pine forests, and warm desert dunes with matching color palettes.',
    keywords: ['minimalist nature wallpaper 4k', 'mountain minimal wallpaper', 'ocean aesthetic background'],
  },
  anime: {
    id: 'anime',
    name: 'Anime & Japan',
    headline: 'Minimalist Anime & Japan Wallpapers',
    title: 'Minimal Anime Wallpapers 4K — Tokyo, Samurai & Studio Aesthetics',
    description:
      'Curated collection of minimalist anime wallpapers, serene Japanese street scenes, samurai silhouettes, and sakura artwork in crisp 4K UHD and mobile ratios.',
    keywords: ['minimal anime wallpaper', 'sakura wallpaper 4k', 'samurai aesthetic background'],
  },
  nord: {
    id: 'nord',
    name: 'Nord Aesthetic',
    headline: 'Nord Aesthetic Wallpapers for Linux & Mac Setups',
    title: 'Nord Aesthetic Wallpapers 4K — Arctic Slate & Frost Setup Themes',
    description:
      'Handpicked Nord color palette wallpapers tuned for Linux ricing, macOS workspaces, and low-glare coding setups with frost blues and polar nights.',
    keywords: ['nord wallpaper 4k', 'nordic theme background', 'linux rice nord wallpaper'],
  },
  space: {
    id: 'space',
    name: 'Space & Cosmic',
    headline: 'Minimal Space & Cosmic 4K Wallpapers',
    title: 'Minimal Space Wallpapers 4K — Astronauts, Nebulas & Deep Cosmos',
    description:
      'Explore cosmic solitude with minimalist space wallpapers featuring lone astronauts, orbital views, and deep-black planetary horizons.',
    keywords: ['minimal space wallpaper 4k', 'astronaut minimal wallpaper', 'dark cosmos background'],
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    headline: 'Cyberpunk & Tokyo Night Aesthetic Wallpapers',
    title: 'Cyberpunk Minimalist Wallpapers 4K — Neon Grids & Nightscapes',
    description:
      'Futuristic cyberpunk wallpapers featuring neon rain reflections, glowing city skylines, and retro-synth grids tailored for desktop and ultrawide monitors.',
    keywords: ['cyberpunk wallpaper 4k', 'tokyo night aesthetic wallpaper', 'neon desktop background'],
  },
  oled: {
    id: 'oled',
    name: 'OLED Black',
    headline: 'True Pitch-Black OLED & AMOLED Wallpapers',
    title: 'True Black OLED Wallpapers 4K — Battery Saving Pitch Black Art',
    description:
      'High-contrast true black wallpapers engineered with deep ink pixels (#000000) to maximize contrast and battery efficiency on OLED phones and monitors.',
    keywords: ['oled black wallpaper 4k', 'amoled dark wallpaper iphone', 'pure black minimal wallpaper'],
  },
  monochrome: {
    id: 'monochrome',
    name: 'Monochrome',
    headline: 'Monochrome Noir & Architectural Wallpapers',
    title: 'Monochrome Noir Wallpapers 4K — Brutalist & Ink Minimalism',
    description:
      'Zero-distraction black, white, and charcoal minimalist wallpapers highlighting architectural geometry and dramatic high-contrast shadows.',
    keywords: ['monochrome wallpaper 4k', 'black and white minimal background', 'noir desktop wallpaper'],
  },
  minimal: {
    id: 'minimal',
    name: 'Minimalist',
    headline: 'Clean Geometric & Minimalist Wallpapers',
    title: 'Clean Minimalist Wallpapers 4K — Abstract Forms & Calm Spaces',
    description:
      'Distraction-free minimalist wallpapers designed for crisp productivity setups, featuring Bauhaus forms, subtle gradients, and balanced negative space.',
    keywords: ['clean minimalist wallpaper', 'minimal desktop background 4k', 'aesthetic workspace wallpaper'],
  },
  abstract: {
    id: 'abstract',
    name: 'Abstract',
    headline: 'Abstract Color Harmonies & Vector Wallpapers',
    title: 'Abstract Minimal Wallpapers 4K — Fluid Shapes & Gradients',
    description:
      'Explore high-resolution abstract minimalist art, retro palettes including Gruvbox and Rose Pine, and smooth atmospheric color gradients.',
    keywords: ['abstract minimal wallpaper 4k', 'gruvbox wallpaper', 'geometric gradient wallpaper'],
  },
};

export const FAQ_ITEMS = [
  {
    q: 'What resolutions and aspect ratios are available on minimal.wall?',
    a: 'All 1,368 wallpapers are archived in high-resolution QHD, 4K UHD, and up to 8K native formats. From the interactive viewer or detail page, you can also download tailored smart crops formatted for 16:9 Desktops (3840×2160), 21:9 Ultrawide monitors (3440×1440), 9:16 iPhones & Android phones (1170×2532), and 4:3 tablets.',
  },
  {
    q: 'How does CIELAB ΔE perceptual color matching work?',
    a: 'Every artwork in the catalog is processed with K-Means color clustering to extract its top 4 dominant colors and their spatial percentages. Colors are converted into the perceptual CIELAB color space so you can pick any custom HEX shade and adjust the Delta-E tolerance slider to discover visually harmonious wallpapers.',
  },
  {
    q: 'How can developers export color palettes for desktop ricing?',
    a: 'Open any wallpaper and click "Export" next to the extracted palette swatches. You can copy ready-to-use CSS custom properties, Tailwind CSS color extensions, or Alacritty / Kitty terminal color configurations in a single click.',
  },
  {
    q: 'Can I preview wallpapers on an iPhone or MacBook before downloading?',
    a: 'Yes. Inside the fullscreen wallpaper viewer, press M or switch between Raw Artwork, Desktop (MacBook Pro chassis with macOS menu bar), and Mobile (iPhone frame with real-time lock screen clock and widgets) to see how your setup looks before saving.',
  },
];

export function getWallpaperAltText(wallpaper) {
  if (!wallpaper) return 'Minimalist 4K wallpaper';
  const catLabel = CATEGORY_SEO[wallpaper.category]?.name || wallpaper.category || 'Minimal';
  const res = wallpaper.resolutionBadge || '4K';
  return `${wallpaper.title} — ${res} ${catLabel} minimalist wallpaper for desktop and mobile`;
}

export function getTagSeo(tag) {
  const cleanTag = decodeURIComponent(tag || '').trim().toLowerCase();
  const formatted = cleanTag.charAt(0).toUpperCase() + cleanTag.slice(1);
  return {
    tag: cleanTag,
    headline: `#${cleanTag} Minimalist Wallpapers (4K & HD)`,
    title: `#${formatted} Minimal Wallpapers 4K — Curated Desktop & Mobile Art`,
    description: `Browse and download curated #${cleanTag} minimalist wallpapers in 4K UHD, ultrawide 21:9, and mobile 9:16 formats with extracted color palettes.`,
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'An adaptive minimalist wallpaper platform powered by CIELAB color science, photorealistic device mockups, and global CDN delivery.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildImageGalleryJsonLd(wallpapers = [], pageUrl = SITE_URL, name = 'minimal.wall Curated Collection') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name,
    url: pageUrl,
    numberOfItems: wallpapers.length,
    associatedMedia: wallpapers.slice(0, 20).map((w) => ({
      '@type': 'ImageObject',
      name: w.title,
      caption: getWallpaperAltText(w),
      contentUrl: w.urls?.original || w.urls?.preview,
      thumbnailUrl: w.urls?.thumbnail,
      url: `${SITE_URL}/wallpaper/${w.slug}`,
      width: w.dimensions?.width,
      height: w.dimensions?.height,
    })),
  };
}

export function buildWallpaperJsonLd(wallpaper) {
  if (!wallpaper) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    name: wallpaper.title,
    caption: getWallpaperAltText(wallpaper),
    contentUrl: wallpaper.urls?.original,
    thumbnailUrl: wallpaper.urls?.thumbnail,
    representativeOfPage: true,
    width: wallpaper.dimensions?.width,
    height: wallpaper.dimensions?.height,
    encodingFormat: wallpaper.urls?.original?.endsWith('.png') ? 'image/png' : 'image/jpeg',
    keywords: wallpaper.tags?.join(', '),
    url: `${SITE_URL}/wallpaper/${wallpaper.slug}`,
  };
}

export function buildBreadcrumbJsonLd(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqJsonLd(items = FAQ_ITEMS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
