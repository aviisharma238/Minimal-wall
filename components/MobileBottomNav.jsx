'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutGrid, Compass, Bookmark } from 'lucide-react';

export default function MobileBottomNav({
  favoritesCount: propFavoritesCount,
  favoritesOnly = false,
  onSelectGallery,
  onSelectSaved,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [storedCount, setStoredCount] = useState(0);

  useEffect(() => {
    if (typeof propFavoritesCount === 'number') return;
    try {
      const raw = localStorage.getItem('minimal_favorites');
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) setStoredCount(arr.length);
      }
    } catch (e) {}
  }, [propFavoritesCount]);

  const badgeCount =
    typeof propFavoritesCount === 'number' ? propFavoritesCount : storedCount;

  const isExplore = pathname === '/explore';
  const isSaved = !isExplore && favoritesOnly;
  const isGallery =
    !isExplore &&
    !isSaved &&
    (pathname === '/' ||
      pathname?.startsWith('/category') ||
      pathname?.startsWith('/tag'));

  const handleGalleryClick = () => {
    if (onSelectGallery) {
      onSelectGallery();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  };

  const handleSavedClick = () => {
    if (onSelectSaved) {
      onSelectSaved();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/?saved=1');
    }
  };

  return (
    <nav aria-label="Mobile bottom navigation" className="mobile-bottom-nav-wrap">
      <div className="mobile-bottom-nav-pill">
        <button
          type="button"
          onClick={handleGalleryClick}
          className={`mobile-nav-tab ${isGallery ? 'mobile-nav-tab--active' : ''}`}
        >
          <LayoutGrid size={14} />
          <span>Gallery</span>
        </button>

        <Link
          href="/explore"
          className={`mobile-nav-tab ${isExplore ? 'mobile-nav-tab--active' : ''}`}
        >
          <Compass size={14} />
          <span>Explore</span>
        </Link>

        <button
          type="button"
          onClick={handleSavedClick}
          className={`mobile-nav-tab ${isSaved ? 'mobile-nav-tab--active' : ''}`}
        >
          <Bookmark size={14} />
          <span>Saved</span>
          {badgeCount > 0 && (
            <span
              className={`mobile-nav-badge ${isSaved ? 'mobile-nav-badge--active' : ''}`}
            >
              {badgeCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
