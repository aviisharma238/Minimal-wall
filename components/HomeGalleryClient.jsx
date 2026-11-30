'use client';

import { useState, useEffect, useMemo } from 'react';
import Header from '@/components/Header';
import ColorRibbon from '@/components/ColorRibbon';
import CategoryFilters from '@/components/CategoryFilters';
import WallpaperGrid from '@/components/WallpaperGrid';
import WallpaperViewer from '@/components/WallpaperViewer';
import CommandPalette from '@/components/CommandPalette';
import MobileBottomNav from '@/components/MobileBottomNav';
import SeoFaqSection from '@/components/SeoFaqSection';
import SiteFooter from '@/components/SiteFooter';
import { WALLPAPERS } from '@/data/wallpapers';
import { POPULAR_TAGS, filterWallpapers, matchesTag } from '@/lib/filters';
import { ChevronDown } from 'lucide-react';

// Fisher-Yates shuffle
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function HomeGalleryClient({
  initialCategory = 'all',
  initialTag = '',
  syncUrl = true,
  hubBanner = null,
}) {
  const [shuffledWallpapers, setShuffledWallpapers] = useState(WALLPAPERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [natureType, setNatureType] = useState('all');
  const [format, setFormat] = useState('all');
  const [activeTag, setActiveTag] = useState(initialTag);
  const [colorMode, setColorMode] = useState('family');
  const [colorFamily, setColorFamily] = useState('all');
  const [targetHex, setTargetHex] = useState('#00638E');
  const [similarityThreshold, setSimilarityThreshold] = useState(35);
  const [density, setDensity] = useState('balanced');
  const [mobileColumns, setMobileColumns] = useState(2);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selectedWallpaper, setSelectedWallpaper] = useState(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  // Pagination: Load 30 thumbnails initially
  const [visibleCount, setVisibleCount] = useState(30);

  // Sync URL search parameters on initial mount (root gallery only)
  useEffect(() => {
    if (!syncUrl || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    const natureParam = params.get('nature');
    const qParam = params.get('q');
    const colorParam = params.get('color');
    const tagParam = params.get('tag');
    const savedParam = params.get('saved');
    if (catParam) setCategory(catParam);
    if (natureParam) setNatureType(natureParam);
    if (qParam) setSearchQuery(qParam);
    if (tagParam) setActiveTag(tagParam);
    if (savedParam === '1') setFavoritesOnly(true);
    if (colorParam) {
      setColorMode('family');
      setColorFamily(colorParam);
    }
  }, [syncUrl]);

  // Update URL search parameters when filters change (shareable filter state)
  useEffect(() => {
    if (!syncUrl || typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (category && category !== 'all') params.set('category', category);
    if (natureType && natureType !== 'all') params.set('nature', natureType);
    if (searchQuery) params.set('q', searchQuery);
    if (activeTag) params.set('tag', activeTag);
    if (colorFamily && colorFamily !== 'all') params.set('color', colorFamily);
    const qs = params.toString();
    const newUrl = qs ? `?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', newUrl);
  }, [syncUrl, category, natureType, searchQuery, activeTag, colorFamily]);

  // Randomize wallpapers on initial client mount so each visit feels fresh
  useEffect(() => {
    setShuffledWallpapers(shuffleArray(WALLPAPERS));
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(30);
  }, [
    searchQuery,
    category,
    natureType,
    format,
    activeTag,
    colorMode,
    colorFamily,
    targetHex,
    similarityThreshold,
    favoritesOnly,
  ]);

  // Load saved favorites on client mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('minimal_favorites');
      if (stored) {
        setFavoriteIds(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load favorites', e);
    }
  }, []);

  // Save favorites when updated
  const toggleFavorite = (id) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem('minimal_favorites', JSON.stringify(next));
      } catch (e) {
        console.error('Failed to save favorites', e);
      }
      return next;
    });
  };

  // Pre-calculate real item counts for each color family across entire catalog
  const colorCounts = useMemo(() => {
    const counts = { all: WALLPAPERS.length };
    for (const w of WALLPAPERS) {
      const fam = w.colorFamily || 'monochrome';
      counts[fam] = (counts[fam] || 0) + 1;
    }
    return counts;
  }, []);

  // Pre-calculate real item counts for each curated tag across the catalog
  const tagCounts = useMemo(() => {
    const counts = {};
    for (const tag of POPULAR_TAGS) {
      counts[tag] = WALLPAPERS.filter((w) => matchesTag(w, tag)).length;
    }
    return counts;
  }, []);

  const handleSelectTag = (tag) => {
    setActiveTag(tag);
    if (tag) {
      const matchesInCurrent = WALLPAPERS.some(
        (w) => matchesTag(w, tag) && (category === 'all' || w.category === category)
      );
      if (!matchesInCurrent) {
        setCategory('all');
        setNatureType('all');
      }
    }
  };

  // Filter wallpapers based on all active parameters
  const filteredWallpapers = useMemo(() => {
    return filterWallpapers(shuffledWallpapers, {
      searchQuery,
      category,
      natureType,
      format,
      activeTag,
      colorMode,
      colorFamily,
      targetHex,
      similarityThreshold,
      favoriteIds,
      favoritesOnly,
    });
  }, [
    shuffledWallpapers,
    searchQuery,
    category,
    natureType,
    format,
    activeTag,
    colorMode,
    colorFamily,
    targetHex,
    similarityThreshold,
    favoriteIds,
    favoritesOnly,
  ]);

  // Smooth scroll helper into gallery stage
  const scrollToGallery = () => {
    const el = document.getElementById('gallery-stage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Pick a random wallpaper (Surprise Me)
  const handleRandomShuffle = () => {
    const list =
      filteredWallpapers.length > 0 ? filteredWallpapers : shuffledWallpapers;
    const randomItem = list[Math.floor(Math.random() * list.length)];
    if (randomItem) {
      setSelectedWallpaper(randomItem);
    }
  };

  // Global Keyboard Shortcuts (⌘K, Ctrl+K, /, R)
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      } else if (e.key === '/' && !selectedWallpaper && !isCommandOpen) {
        e.preventDefault();
        setIsCommandOpen(true);
      } else if (
        e.key.toLowerCase() === 'r' &&
        !selectedWallpaper &&
        !isCommandOpen
      ) {
        e.preventDefault();
        handleRandomShuffle();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [selectedWallpaper, isCommandOpen, filteredWallpapers, shuffledWallpapers]);

  // Visible subset (30 initially, then +30 per click)
  const displayedWallpapers = useMemo(() => {
    return filteredWallpapers.slice(0, visibleCount);
  }, [filteredWallpapers, visibleCount]);

  const hasMore = visibleCount < filteredWallpapers.length;

  const loadMore = () => {
    setVisibleCount((prev) => prev + 30);
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setCategory(initialCategory);
    setNatureType('all');
    setFormat('all');
    setActiveTag(initialTag);
    setColorMode('family');
    setColorFamily('all');
    setFavoritesOnly(false);
    setVisibleCount(30);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Center Floating Pill Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCommandPalette={() => setIsCommandOpen(true)}
        favoritesCount={favoriteIds.length}
        favoritesOnly={favoritesOnly}
        onToggleFavoritesOnly={setFavoritesOnly}
        onResetHome={resetAllFilters}
      />

      {/* Main Container with responsive clearance for pill header */}
      <main className="container main-content">
        {/* Optional Programmatic Hub Hero Banner (on /category/* or /tag/*) or Accessible SEO H1 */}
        {hubBanner || (
          <h1 className="sr-only">
            minimal.wall — Curated Minimalist 4K Wallpapers with CIELAB Color Science
          </h1>
        )}

        {/* Interactive Gallery Stage Anchor */}
        <div id="gallery-stage" style={{ scrollMarginTop: '5.5rem' }}>
          {/* ML Color Ribbon (Desktop Only) */}
          <div className="desktop-color-ribbon">
            <ColorRibbon
              colorMode={colorMode}
              onColorModeChange={setColorMode}
              activeFamily={colorFamily}
              onSelectFamily={setColorFamily}
              targetHex={targetHex}
              onTargetHexChange={setTargetHex}
              similarityThreshold={similarityThreshold}
              onThresholdChange={setSimilarityThreshold}
              colorCounts={colorCounts}
            />
          </div>

          {/* Style, Nature, Screen Format & Curated Tag Filters */}
          <CategoryFilters
            activeCategory={category}
            onSelectCategory={setCategory}
            activeNatureType={natureType}
            onSelectNatureType={setNatureType}
            activeFormat={format}
            onSelectFormat={setFormat}
            activeTag={activeTag}
            onSelectTag={handleSelectTag}
            tagCounts={tagCounts}
            favoritesOnly={favoritesOnly}
            onToggleFavoritesOnly={setFavoritesOnly}
            favoritesCount={favoriteIds.length}
            totalCount={filteredWallpapers.length}
            mobileColumns={mobileColumns}
            onMobileColumnsChange={setMobileColumns}
            hasActiveSearch={Boolean(searchQuery.trim())}
            colorMode={colorMode}
            onColorModeChange={setColorMode}
            activeFamily={colorFamily}
            onSelectFamily={setColorFamily}
            targetHex={targetHex}
            onTargetHexChange={setTargetHex}
            similarityThreshold={similarityThreshold}
            onThresholdChange={setSimilarityThreshold}
            colorCounts={colorCounts}
            onResetFilters={resetAllFilters}
          />

          {/* Image-First CSS Grid Gallery */}
          <WallpaperGrid
            wallpapers={displayedWallpapers}
            onSelectWallpaper={setSelectedWallpaper}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onResetFilters={resetAllFilters}
            density={density}
            onDensityChange={setDensity}
            mobileColumns={mobileColumns}
          />

          {/* Minimal Middle Line to Load More */}
          {hasMore && (
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '2rem 0 4rem',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '1px',
                  background: 'var(--border-subtle)',
                  zIndex: 0,
                }}
              />

              <button
                onClick={loadMore}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.55rem 1.4rem',
                  borderRadius: '9999px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--card-shadow)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)',
                }}
              >
                <span>Load More Wallpapers</span>
                <span
                  className="mono-tag"
                  style={{ color: 'var(--text-muted)', fontSize: '0.625rem' }}
                >
                  ({displayedWallpapers.length} of {filteredWallpapers.length})
                </span>
                <ChevronDown size={14} style={{ opacity: 0.6 }} />
              </button>
            </div>
          )}

          {/* Subtle Completion Mark when all items are loaded */}
          {!hasMore && filteredWallpapers.length > 0 && (
            <div
              style={{
                textAlign: 'center',
                margin: '3rem 0 4rem',
                color: 'var(--text-muted)',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '1px',
                  background: 'var(--border-subtle)',
                }}
              />
              <span>All {filteredWallpapers.length} wallpapers loaded</span>
              <span
                style={{
                  width: '40px',
                  height: '1px',
                  background: 'var(--border-subtle)',
                }}
              />
            </div>
          )}
        </div>

        {/* Curated Collections Directory & SEO FAQ Section */}
        <SeoFaqSection />
      </main>

      {/* Lightbox / Zen Device Viewer with Ambient Bloom */}
      {selectedWallpaper && (
        <WallpaperViewer
          wallpaper={selectedWallpaper}
          allWallpapers={filteredWallpapers}
          onClose={() => setSelectedWallpaper(null)}
          onSelectWallpaper={setSelectedWallpaper}
          isFavorite={favoriteIds.includes(selectedWallpaper.id)}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {/* Spotlight Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        allWallpapers={WALLPAPERS}
        onSelectWallpaper={(w) => {
          setSelectedWallpaper(w);
          setIsCommandOpen(false);
        }}
        onShuffle={handleRandomShuffle}
        onToggleFavorites={() => setFavoritesOnly(true)}
        onFilterCategory={(cat) => {
          setCategory(cat);
          setFavoritesOnly(false);
          scrollToGallery();
        }}
        onFilterFormat={(fmt) => {
          setFormat(fmt);
          setFavoritesOnly(false);
          scrollToGallery();
        }}
        onFilterColorFamily={(fam) => {
          setColorFamily(fam);
          setColorMode('family');
          setFavoritesOnly(false);
          scrollToGallery();
        }}
      />

      {/* Semantic Global Site Footer */}
      <SiteFooter totalCount={WALLPAPERS.length} />

      {/* Mobile Floating Bottom Navigation Dock (<= 768px) */}
      <MobileBottomNav
        favoritesCount={favoriteIds.length}
        favoritesOnly={favoritesOnly}
        onSelectGallery={() => setFavoritesOnly(false)}
        onSelectSaved={() => setFavoritesOnly(true)}
      />
    </div>
  );
}
