'use client';

import { useState, useEffect, useRef } from 'react';
import {
  X,
  Download,
  Heart,
  Monitor,
  Smartphone,
  Image as ImageIcon,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Laptop,
  Tablet,
  Check,
  Clock,
  Lock,
  Flashlight,
  Camera,
} from 'lucide-react';
import DeviceMockup from './DeviceMockup';
import PaletteInspector from './PaletteInspector';
import { getWallpaperAltText } from '@/lib/seo';

const CROP_OPTIONS = [
  { id: 'desktop_4k', label: 'Desktop 4K', sub: '3840 × 2160 • 16:9', badge: 'UHD', icon: Monitor },
  { id: 'mobile', label: 'iPhone / Android', sub: '1170 × 2532 • 9:16 Crop', badge: '9:16', icon: Smartphone },
  { id: 'ultrawide', label: 'Ultrawide Monitor', sub: '3440 × 1440 • 21:9', badge: '21:9', icon: Laptop },
  { id: 'tablet', label: 'iPad & Tablet', sub: '2048 × 2732 • 4:3', badge: '4:3', icon: Tablet },
];

export default function WallpaperViewer({
  wallpaper,
  allWallpapers = [],
  onClose,
  onSelectWallpaper,
  isFavorite,
  onToggleFavorite,
}) {
  const [mockupMode, setMockupMode] = useState('raw'); // 'raw' | 'macbook' | 'iphone'
  const [downloading, setDownloading] = useState(false);
  const [downloadProgressText, setDownloadProgressText] = useState('');
  const [downloadedSuccess, setDownloadedSuccess] = useState(false);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [showWidgets, setShowWidgets] = useState(true);
  const [lockscreenOverlay, setLockscreenOverlay] = useState(true);
  const [timeStr, setTimeStr] = useState('09:41');
  const [dateStr, setDateStr] = useState('Sunday, November 29');

  const downloadMenuRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });

  const primaryColor = wallpaper?.dominantColors?.[0]?.hex || '#2A5C8A';
  const currentIndex = wallpaper ? allWallpapers.findIndex((w) => w.id === wallpaper.id) : -1;

  // Live Lockscreen Clock for Mobile Fullscreen Preview
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const h = now.getHours().toString().padStart(2, '0');
      const m = now.getMinutes().toString().padStart(2, '0');
      setTimeStr(`${h}:${m}`);
      setDateStr(
        now.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    }
  };

  const handleTouchEnd = (e) => {
    if (showDownloadMenu) return;
    if (e.changedTouches && e.changedTouches[0]) {
      const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
      const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;

      if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX < 0) navigateNext();
        else navigatePrev();
      } else if (deltaY > 80 && Math.abs(deltaY) > Math.abs(deltaX)) {
        onClose();
      }
    }
  };

  const navigateNext = () => {
    if (currentIndex >= 0 && currentIndex < allWallpapers.length - 1) {
      onSelectWallpaper(allWallpapers[currentIndex + 1]);
    } else if (allWallpapers.length > 0) {
      onSelectWallpaper(allWallpapers[0]);
    }
  };

  const navigatePrev = () => {
    if (currentIndex > 0) {
      onSelectWallpaper(allWallpapers[currentIndex - 1]);
    } else if (allWallpapers.length > 0) {
      onSelectWallpaper(allWallpapers[allWallpapers.length - 1]);
    }
  };

  const handleDownloadCrop = async (type = 'original') => {
    if (!wallpaper) return;
    setDownloading(true);
    setShowDownloadMenu(false);

    let targetUrl = wallpaper.urls.original;
    let filename = `${wallpaper.slug || 'wallpaper'}-original.png`;
    const isIK = targetUrl?.startsWith('https://ik.imagekit.io');

    if (type === 'mobile') {
      setDownloadProgressText('Formatting for Phone...');
      targetUrl = isIK
        ? `${wallpaper.urls.original}?tr=w-1170,h-2532,fo-auto,q-90,f-auto`
        : wallpaper.urls.original;
      filename = `${wallpaper.slug || 'wallpaper'}-mobile-1170x2532.jpg`;
    } else if (type === 'desktop_4k') {
      setDownloadProgressText('Rendering 4K Desktop...');
      targetUrl = isIK
        ? `${wallpaper.urls.original}?tr=w-3840,h-2160,fo-auto,q-95,f-auto`
        : wallpaper.urls.original;
      filename = `${wallpaper.slug || 'wallpaper'}-pc-4k.jpg`;
    } else if (type === 'ultrawide') {
      setDownloadProgressText('Formatting Ultrawide...');
      targetUrl = isIK
        ? `${wallpaper.urls.original}?tr=w-3440,h-1440,fo-auto,q-95,f-auto`
        : wallpaper.urls.original;
      filename = `${wallpaper.slug || 'wallpaper'}-ultrawide-3440x1440.jpg`;
    } else if (type === 'tablet') {
      setDownloadProgressText('Formatting Tablet 4:3...');
      targetUrl = isIK
        ? `${wallpaper.urls.original}?tr=w-2048,h-2732,fo-auto,q-90,f-auto`
        : wallpaper.urls.original;
      filename = `${wallpaper.slug || 'wallpaper'}-tablet-2048x2732.jpg`;
    } else {
      setDownloadProgressText('Saving Master File...');
    }

    try {
      const response = await fetch(targetUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      setDownloadedSuccess(true);
      setTimeout(() => setDownloadedSuccess(false), 2200);
    } catch (err) {
      window.open(targetUrl, '_blank');
    } finally {
      setDownloading(false);
      setDownloadProgressText('');
    }
  };

  const handleDownload = () => handleDownloadCrop('original');

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (downloadMenuRef.current && !downloadMenuRef.current.contains(e.target)) {
        setShowDownloadMenu(false);
      }
    };
    if (showDownloadMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showDownloadMenu]);

  useEffect(() => {
    if (!wallpaper) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showDownloadMenu) setShowDownloadMenu(false);
        else onClose();
      }
      if (e.key === 'ArrowRight') navigateNext();
      if (e.key === 'ArrowLeft') navigatePrev();
      if (e.key.toLowerCase() === 'm') {
        setMockupMode((prev) =>
          prev === 'raw' ? 'macbook' : prev === 'macbook' ? 'iphone' : 'raw'
        );
      }
      if (e.key.toLowerCase() === 'f') {
        onToggleFavorite(wallpaper.id);
      }
      if (e.key.toLowerCase() === 'd') {
        handleDownload();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [wallpaper, currentIndex, showDownloadMenu]);

  // Adjacent image preloading
  useEffect(() => {
    if (
      !wallpaper ||
      currentIndex < 0 ||
      allWallpapers.length === 0 ||
      typeof window === 'undefined'
    )
      return;

    const nextItem = allWallpapers[currentIndex + 1] || allWallpapers[0];
    const prevItem =
      allWallpapers[currentIndex - 1] || allWallpapers[allWallpapers.length - 1];

    if (nextItem?.urls?.preview) {
      const nextImg = new Image();
      nextImg.src = nextItem.urls.preview;
    }
    if (prevItem?.urls?.preview) {
      const prevImg = new Image();
      prevImg.src = prevItem.urls.preview;
    }
  }, [wallpaper, currentIndex, allWallpapers]);

  if (!wallpaper) return null;

  const renderCropButtons = () => (
    <>
      {CROP_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => handleDownloadCrop(opt.id)}
            className="viewer-crop-option"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Icon size={15} style={{ color: 'var(--text-secondary)' }} />
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{opt.label}</div>
                <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                  {opt.sub}
                </div>
              </div>
            </div>
            <span className="mono-tag viewer-crop-badge">{opt.badge}</span>
          </button>
        );
      })}

      <div style={{ height: '1px', backgroundColor: 'var(--border-subtle)', margin: '0.2rem 0' }} />

      <button
        type="button"
        onClick={() => handleDownloadCrop('original')}
        className="viewer-crop-option"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Sparkles size={15} style={{ color: 'var(--text-primary)' }} />
          <div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>Master Original</div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
              {wallpaper.dimensions?.width} × {wallpaper.dimensions?.height} • Full Quality
            </div>
          </div>
        </div>
        <span
          className="mono-tag"
          style={{
            fontSize: '0.6rem',
            padding: '0.15rem 0.35rem',
            borderRadius: '4px',
            background: 'var(--text-primary)',
            color: 'var(--bg-primary)',
          }}
        >
          RAW
        </span>
      </button>
    </>
  );

  return (
    <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} className="viewer-root">
      {/* ==================== DESKTOP LIGHTBOX STAGE (> 640px) ==================== */}
      <div className="viewer-desktop-shell">
        <div
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '65vw',
            height: '65vh',
            borderRadius: '50%',
            backgroundColor: primaryColor,
            filter: 'blur(130px)',
            opacity: 0.22,
            pointerEvents: 'none',
            zIndex: 0,
            transition: 'background-color 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />

        {/* Desktop Top Bar */}
        <div className="viewer-top-bar">
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
              <h2 className="viewer-title-heading">{wallpaper.title}</h2>
              <span className="mono-tag viewer-res-pill">{wallpaper.resolutionBadge}</span>
              {wallpaper.dimensions?.badge && (
                <span className="mono-tag viewer-sub-pill">{wallpaper.dimensions.badge}</span>
              )}
            </div>
            <div className="mono-tag viewer-meta-line">
              <span>{wallpaper.category.toUpperCase()}</span>
              {wallpaper.natureType && <span>• {wallpaper.natureType.toUpperCase()}</span>}
              <span>• {wallpaper.colorFamily.toUpperCase()}</span>
            </div>
          </div>

          <div className="viewer-mockup-switcher">
            <button
              type="button"
              onClick={() => setMockupMode('raw')}
              title="Raw Artwork (Press M to toggle)"
              className={`viewer-switcher-btn ${
                mockupMode === 'raw' ? 'viewer-switcher-btn--active' : ''
              }`}
            >
              <ImageIcon size={14} />
              <span>Artwork</span>
            </button>

            <button
              type="button"
              onClick={() => setMockupMode('macbook')}
              title="MacBook Mockup"
              className={`viewer-switcher-btn ${
                mockupMode === 'macbook' ? 'viewer-switcher-btn--active' : ''
              }`}
            >
              <Monitor size={14} />
              <span>Desktop</span>
            </button>

            <button
              type="button"
              onClick={() => setMockupMode('iphone')}
              title="iPhone Mockup"
              className={`viewer-switcher-btn ${
                mockupMode === 'iphone' ? 'viewer-switcher-btn--active' : ''
              }`}
            >
              <Smartphone size={14} />
              <span>Mobile</span>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              onClick={() => onToggleFavorite(wallpaper.id)}
              aria-label="Save to favorites (Press F)"
              title="Save to favorites (F)"
              className="viewer-circle-btn"
              style={{ color: isFavorite ? '#EF4444' : 'var(--text-primary)' }}
            >
              <Heart size={18} fill={isFavorite ? '#EF4444' : 'none'} />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close viewer (Esc)"
              title="Close (Esc)"
              className="viewer-circle-btn"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Desktop Canvas + Nav Arrows */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            maxWidth: '1560px',
            width: '100%',
            margin: '1.25rem auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <button
            type="button"
            onClick={navigatePrev}
            aria-label="Previous wallpaper (←)"
            title="Previous (←)"
            className="viewer-nav-btn"
            style={{ left: 0 }}
          >
            <ChevronLeft size={20} />
          </button>

          <div className="viewer-canvas-pad">
            <DeviceMockup
              wallpaper={wallpaper}
              mode={mockupMode}
              showWidgets={showWidgets}
              onToggleWidgets={() => setShowWidgets(!showWidgets)}
            />
          </div>

          <button
            type="button"
            onClick={navigateNext}
            aria-label="Next wallpaper (→)"
            title="Next (→)"
            className="viewer-nav-btn"
            style={{ right: 0 }}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Desktop Bottom Bar */}
        <div className="viewer-bottom-bar">
          <PaletteInspector dominantColors={wallpaper.dominantColors} />

          <div className="viewer-bottom-actions">
            <div className="mono-tag desktop-only-hints viewer-kbd-hints">
              <span>[← / →] NAV</span>
              <span>[M] MOCKUP</span>
              <span>[F] FAV</span>
              <span>[D] SAVE</span>
            </div>

            <a
              href={`/wallpaper/${wallpaper.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="viewer-permalink-btn"
            >
              <ExternalLink size={14} />
              <span>Permalink</span>
            </a>

            <div ref={downloadMenuRef} style={{ position: 'relative' }}>
              <div className="viewer-split-dl">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloading}
                  title="Download original file (Press D)"
                  className="viewer-split-dl-main"
                >
                  {downloadedSuccess ? <Check size={15} /> : <Download size={15} />}
                  <span>
                    {downloading
                      ? downloadProgressText || 'Downloading...'
                      : downloadedSuccess
                      ? 'Saved!'
                      : `Download ${wallpaper.resolutionBadge || 'Original'}`}
                  </span>
                </button>

                <div className="viewer-split-divider" />

                <button
                  type="button"
                  onClick={() => setShowDownloadMenu((prev) => !prev)}
                  disabled={downloading}
                  aria-label="Choose tailored resolution"
                  title="Choose device resolution"
                  className="viewer-split-dl-toggle"
                >
                  <ChevronDown
                    size={14}
                    style={{
                      transform: showDownloadMenu ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>
              </div>

              {showDownloadMenu && (
                <div className="viewer-desktop-dropdown">
                  <div
                    className="mono-tag"
                    style={{
                      padding: '0.35rem 0.6rem',
                      color: 'var(--text-muted)',
                      fontSize: '0.625rem',
                      borderBottom: '1px solid var(--border-subtle)',
                      marginBottom: '0.2rem',
                    }}
                  >
                    TAILORED DEVICE CROPS
                  </div>
                  {renderCropButtons()}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE FULLSCREEN LOCKSCREEN PREVIEW (<= 640px) ==================== */}
      <div className="viewer-mobile-lockscreen-shell">
        {/* Full-bleed Edge-to-Edge Artwork */}
        <img
          src={wallpaper.urls.preview || wallpaper.urls.original}
          alt={getWallpaperAltText(wallpaper)}
          className="mobile-preview-bg"
        />

        {/* Top Controls: Close + Live Lockscreen Clock Toggle */}
        <div className="mobile-preview-top">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="mobile-preview-circle"
          >
            <X size={17} />
          </button>

          <button
            type="button"
            onClick={() => setLockscreenOverlay((prev) => !prev)}
            className={`mobile-lockscreen-toggle ${
              lockscreenOverlay ? 'mobile-lockscreen-toggle--on' : ''
            }`}
          >
            <Clock size={13} />
            <span>{lockscreenOverlay ? 'Lockscreen On' : 'Preview Clock'}</span>
          </button>
        </div>

        {/* Center Lockscreen Time & Date Overlay */}
        {lockscreenOverlay && (
          <div className="mobile-lockscreen-clock">
            <div className="mobile-lockscreen-date">
              <Lock size={11} />
              <span>{dateStr}</span>
            </div>
            <div className="mobile-lockscreen-time">{timeStr}</div>
          </div>
        )}

        {/* Bottom Lockscreen Icons & Frosted Action Dock */}
        <div className="mobile-preview-bottom">
          {lockscreenOverlay && (
            <div className="mobile-lockscreen-shortcuts" aria-hidden="true">
              <div className="mobile-shortcut-circle">
                <Flashlight size={16} />
              </div>
              <div className="mobile-shortcut-circle">
                <Camera size={16} />
              </div>
            </div>
          )}

          <div className="mobile-preview-dock">
            <div className="mobile-preview-dock-header">
              <div style={{ minWidth: 0 }}>
                <h2 className="mobile-preview-title">{wallpaper.title}</h2>
                <p className="mobile-preview-meta">
                  {wallpaper.category} • {wallpaper.dimensions?.width}×{wallpaper.dimensions?.height}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onToggleFavorite(wallpaper.id)}
                aria-label="Favorite wallpaper"
                className="mobile-preview-fav"
              >
                <Heart
                  size={17}
                  fill={isFavorite ? '#EF4444' : 'none'}
                  color={isFavorite ? '#EF4444' : '#e4e4e7'}
                />
              </button>
            </div>

            <div className="mobile-preview-actions">
              <button
                type="button"
                onClick={() => handleDownloadCrop('mobile')}
                disabled={downloading}
                className="mobile-preview-dl-btn"
              >
                {downloadedSuccess ? (
                  <>
                    <Check size={15} color="#059669" />
                    <span>Saved to Photos</span>
                  </>
                ) : downloading ? (
                  <span>{downloadProgressText || 'Saving...'}</span>
                ) : (
                  <>
                    <Download size={15} />
                    <span>Download Phone 9:16</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowDownloadMenu((prev) => !prev)}
                disabled={downloading}
                className="mobile-preview-sizes-btn"
              >
                <span>Sizes</span>
                <ChevronDown size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Device Crop Bottom Sheet */}
        {showDownloadMenu && (
          <div
            className="mobile-crop-sheet-backdrop"
            onClick={() => setShowDownloadMenu(false)}
          >
            <div className="mobile-crop-sheet" onClick={(e) => e.stopPropagation()}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '0.5rem',
                  marginBottom: '0.35rem',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <span className="mono-tag" style={{ color: 'var(--text-muted)', fontSize: '0.625rem' }}>
                  TAILORED DEVICE CROPS
                </span>
                <button
                  type="button"
                  onClick={() => setShowDownloadMenu(false)}
                  aria-label="Close crop menu"
                  style={{ color: 'var(--text-muted)', padding: '2px' }}
                >
                  <X size={15} />
                </button>
              </div>
              {renderCropButtons()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
