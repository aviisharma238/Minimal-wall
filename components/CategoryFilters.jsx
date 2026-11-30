'use client';

import { useState } from 'react';
import {
  Heart,
  Hash,
  X,
  SlidersHorizontal,
  Sparkles,
  Monitor,
  Smartphone,
  Maximize2,
  LayoutGrid,
  Square,
  Palette,
  Check,
  RotateCcw,
} from 'lucide-react';
import { COLOR_FAMILIES } from '@/lib/colors';
import { POPULAR_TAGS } from '@/lib/filters';

export { POPULAR_TAGS };

const CATEGORIES = [
  { id: 'all', label: 'All Styles' },
  { id: 'nature', label: 'Nature' },
  { id: 'anime', label: 'Anime & Japan' },
  { id: 'nord', label: 'Nord Aesthetic' },
  { id: 'space', label: 'Space & Cosmic' },
  { id: 'cyberpunk', label: 'Cyberpunk' },
  { id: 'oled', label: 'OLED Black' },
  { id: 'monochrome', label: 'Monochrome' },
  { id: 'minimal', label: 'Minimalist' },
  { id: 'abstract', label: 'Abstract' },
];

const NATURE_SUBTYPES = [
  { id: 'all', label: 'All Nature' },
  { id: 'mountain', label: 'Mountains' },
  { id: 'forest', label: 'Forests' },
  { id: 'ocean', label: 'Oceans' },
  { id: 'sky', label: 'Cosmic & Sky' },
  { id: 'desert', label: 'Dunes' },
];

const FORMAT_TYPES = [
  { id: 'all', label: 'All', title: 'All Formats' },
  { id: '16:9', label: '16:9 PC', title: '16:9 Desktop PC' },
  { id: '21:9', label: '21:9 Ultra', title: '21:9 Ultrawide Monitor' },
  { id: '9:16', label: '9:16 Phone', title: '9:16 Mobile Phone' },
];

export default function CategoryFilters({
  activeCategory = 'all',
  onSelectCategory,
  activeNatureType = 'all',
  onSelectNatureType,
  activeFormat = 'all',
  onSelectFormat,
  favoritesOnly = false,
  onToggleFavoritesOnly,
  favoritesCount = 0,
  totalCount = 0,
  activeTag = '',
  onSelectTag,
  tagCounts = {},
  // Mobile Grid Layout Switcher
  mobileColumns = 2,
  onMobileColumnsChange,
  hasActiveSearch = false,
  // Color Props for mobile drawer
  colorMode = 'family',
  onColorModeChange,
  activeFamily = 'all',
  onSelectFamily,
  targetHex = '#00638E',
  onTargetHexChange,
  similarityThreshold = 35,
  onThresholdChange,
  colorCounts = {},
  onResetFilters,
}) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const activeDrawerCount =
    (colorMode === 'similarity' || (activeFamily && activeFamily !== 'all') ? 1 : 0) +
    (activeTag ? 1 : 0) +
    (activeFormat && activeFormat !== 'all' ? 1 : 0);

  const hasAnyFilter =
    activeDrawerCount > 0 ||
    (activeCategory && activeCategory !== 'all') ||
    hasActiveSearch ||
    favoritesOnly;

  return (
    <div>
      {/* 1. Smart 2-Row Mobile Filter System (Only shown on phones/tablets <=768px) */}
      <div className="mobile-filter-system">
        {/* Row A: Drawer Trigger + Divider + Scrollable Style Pills */}
        <div className="mobile-filter-row-a">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className={`mobile-drawer-btn ${activeDrawerCount > 0 ? 'mobile-drawer-btn--active' : ''}`}
          >
            <SlidersHorizontal size={13} />
            <span>Filters</span>
            {activeDrawerCount > 0 && (
              <span className="mobile-drawer-badge">{activeDrawerCount}</span>
            )}
          </button>

          <div className="mobile-filter-divider" />

          <div className="mobile-pills-scroll no-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = !favoritesOnly && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    if (favoritesOnly) onToggleFavoritesOnly(false);
                    onSelectCategory(cat.id);
                  }}
                  className={`mobile-style-pill ${isActive ? 'mobile-style-pill--active' : ''}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row B: Scrollable 1-Tap Curated Tags + Masonry/Single Density Switcher */}
        <div className="mobile-filter-row-b">
          <div className="mobile-tags-scroll no-scrollbar">
            {POPULAR_TAGS.map((tag) => {
              const isTagActive = activeTag.toLowerCase() === tag.toLowerCase();
              const count = tagCounts[tag];
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onSelectTag(isTagActive ? '' : tag)}
                  className={`mobile-tag-chip ${isTagActive ? 'mobile-tag-chip--active' : ''}`}
                >
                  <span>#{tag}</span>
                  {typeof count === 'number' && (
                    <span style={{ opacity: 0.5, fontSize: '0.5625rem' }}>{count}</span>
                  )}
                </button>
              );
            })}
          </div>

          {onMobileColumnsChange && (
            <div className="mobile-density-toggle" role="group" aria-label="Mobile grid layout">
              <button
                type="button"
                onClick={() => onMobileColumnsChange(2)}
                aria-label="2 Column Masonry"
                className={`mobile-density-btn ${mobileColumns === 2 ? 'mobile-density-btn--active' : ''}`}
              >
                <LayoutGrid size={13} />
              </button>
              <button
                type="button"
                onClick={() => onMobileColumnsChange(1)}
                aria-label="1 Column Immersive"
                className={`mobile-density-btn ${mobileColumns === 1 ? 'mobile-density-btn--active' : ''}`}
              >
                <Square size={13} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Active Filter Status Strip */}
        <div className="mobile-status-strip">
          <span>
            Showing <strong>{totalCount.toLocaleString()}</strong>{' '}
            {favoritesOnly ? 'saved ' : ''}wallpapers
            {activeFormat !== 'all' ? ` • ${activeFormat}` : ''}
          </span>
          {hasAnyFilter && onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="mobile-status-reset"
            >
              <RotateCcw size={11} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Desktop Full Filter Matrix (Shown on screens >=768px) */}
      <div className="desktop-category-filters">
        {/* Primary Category Row & Format Selector */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div
            className="no-scrollbar"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              overflowX: 'auto',
              paddingBottom: '0.2rem',
              WebkitOverflowScrolling: 'touch',
              flex: '1',
              minWidth: 0,
            }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = !favoritesOnly && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    if (favoritesOnly) onToggleFavoritesOnly(false);
                    onSelectCategory(cat.id);
                  }}
                  style={{
                    padding: '0.4rem 0.85rem',
                    borderRadius: '8px',
                    fontSize: '0.8125rem',
                    fontWeight: isActive ? 500 : 400,
                    background: isActive ? 'var(--brand-primary)' : 'transparent',
                    border: isActive
                      ? '1px solid var(--brand-primary)'
                      : '1px solid var(--border-subtle)',
                    color: isActive ? 'var(--brand-on-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    flexShrink: 0,
                    transition: 'var(--transition-smooth)',
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Right Side: Format & Favorites Filter */}
          <div className="category-controls-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                display: 'inline-flex',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '2px',
              }}
            >
              {FORMAT_TYPES.map((fmt) => {
                const isFmtActive = activeFormat === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    onClick={() => onSelectFormat(fmt.id)}
                    title={fmt.title}
                    style={{
                      padding: '0.28rem 0.6rem',
                      borderRadius: '6px',
                      fontSize: '0.71875rem',
                      fontFamily: 'var(--font-mono)',
                      background: isFmtActive ? 'var(--brand-soft-bg)' : 'transparent',
                      color: isFmtActive ? 'var(--brand-soft-text)' : 'var(--text-muted)',
                      cursor: 'pointer',
                    }}
                  >
                    {fmt.label}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => onToggleFavoritesOnly(!favoritesOnly)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.4rem 0.85rem',
                borderRadius: '8px',
                fontSize: '0.8125rem',
                fontWeight: favoritesOnly ? 500 : 400,
                background: favoritesOnly ? 'var(--bg-surface)' : 'transparent',
                border: favoritesOnly
                  ? '1px solid #EF4444'
                  : '1px solid var(--border-subtle)',
                color: favoritesOnly ? '#EF4444' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
              }}
            >
              <Heart size={14} fill={favoritesOnly ? '#EF4444' : 'none'} />
              <span>Favorites ({favoritesCount})</span>
            </button>
          </div>
        </div>

        {/* Curated Tags Row */}
        <div
          className="no-scrollbar"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            overflowX: 'auto',
            padding: '0.2rem 0',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          <span
            className="mono-tag"
            style={{ color: 'var(--text-muted)', fontSize: '0.625rem', marginRight: '0.2rem', flexShrink: 0 }}
          >
            CURATED TAGS:
          </span>

          {activeTag && (
            <button
              onClick={() => onSelectTag('')}
              title="Clear active tag filter"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                padding: '0.2rem 0.5rem',
                borderRadius: '6px',
                fontSize: '0.6875rem',
                fontFamily: 'var(--font-mono)',
                background: 'rgba(235, 87, 87, 0.15)',
                color: '#eb5757',
                border: '1px solid rgba(235, 87, 87, 0.35)',
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'all 0.15s ease',
              }}
            >
              <X size={11} />
              <span>Clear Tag</span>
            </button>
          )}

          {POPULAR_TAGS.map((tag) => {
            const isTagActive = activeTag.toLowerCase() === tag.toLowerCase();
            const count = tagCounts[tag];
            return (
              <button
                key={tag}
                onClick={() => onSelectTag(isTagActive ? '' : tag)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.22rem 0.6rem',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  background: isTagActive ? 'var(--brand-primary)' : 'var(--bg-surface-elevated)',
                  color: isTagActive ? 'var(--brand-on-primary)' : 'var(--text-secondary)',
                  border: isTagActive ? '1px solid var(--brand-primary)' : '1px solid var(--border-subtle)',
                  boxShadow: isTagActive ? '0 4px 12px -2px var(--brand-glow)' : 'none',
                  cursor: 'pointer',
                  flexShrink: 0,
                  transition: 'all 0.15s ease',
                }}
              >
                <span>#{tag}</span>
                {typeof count === 'number' && (
                  <span
                    style={{
                      fontSize: '0.625rem',
                      opacity: isTagActive ? 0.95 : 0.65,
                      padding: '0.05rem 0.28rem',
                      borderRadius: '4px',
                      background: isTagActive ? 'rgba(255, 255, 255, 0.2)' : 'var(--bg-surface)',
                    }}
                  >
                    {count}
                  </span>
                )}
                {isTagActive && <X size={11} style={{ marginLeft: '1px' }} />}
              </button>
            );
          })}
        </div>

        {/* Nature Subtype Row */}
        {activeCategory === 'nature' && !favoritesOnly && (
          <div
            className="no-scrollbar"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              overflowX: 'auto',
              paddingLeft: '0.25rem',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            <span
              className="mono-tag"
              style={{ color: 'var(--text-muted)', fontSize: '0.625rem', marginRight: '0.25rem' }}
            >
              NATURE:
            </span>
            {NATURE_SUBTYPES.map((sub) => {
              const isActive = activeNatureType === sub.id;
              return (
                <button
                  key={sub.id}
                  onClick={() => onSelectNatureType(sub.id)}
                  style={{
                    padding: '0.25rem 0.65rem',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: isActive ? 500 : 400,
                    background: isActive ? 'var(--bg-surface-elevated)' : 'transparent',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                    border: 'none',
                    cursor: 'pointer',
                    flexShrink: 0,
                    transition: 'color 0.15s ease',
                  }}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Mobile Filter Drawer / Bottom Sheet */}
      {isDrawerOpen && (
        <div
          onClick={() => setIsDrawerOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'flex-end',
            animation: 'cmdFadeIn 0.15s ease',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              backgroundColor: 'var(--bg-surface)',
              borderRadius: '24px 24px 0 0',
              border: '1px solid var(--border-subtle)',
              borderBottom: 'none',
              padding: '1.25rem 1.25rem calc(1.5rem + env(safe-area-inset-bottom, 0px))',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              animation: 'slideUpMobile 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Sheet Handle & Header */}
            <div>
              <div
                style={{
                  width: '40px',
                  height: '4px',
                  borderRadius: '999px',
                  backgroundColor: 'var(--border-subtle)',
                  margin: '0 auto 0.9rem',
                }}
              />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Palette size={16} color="var(--brand-soft-text)" />
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
                    Discovery &amp; Filters
                  </h3>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  {onResetFilters && (
                    <button
                      type="button"
                      onClick={() => onResetFilters()}
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        padding: '0.3rem 0.55rem',
                      }}
                    >
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(false)}
                    aria-label="Close filters"
                    style={{
                      border: 'none',
                      background: 'var(--bg-surface-elevated)',
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* Section 1: ML Color Discovery (Color Family + CIELAB Delta-E Slider) */}
            {onSelectFamily && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="mono-tag" style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>
                    ML COLOR DISCOVERY
                  </span>

                  {onColorModeChange && (
                    <div
                      style={{
                        display: 'inline-flex',
                        padding: '2px',
                        borderRadius: '8px',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => onColorModeChange('family')}
                        style={{
                          padding: '0.25rem 0.6rem',
                          borderRadius: '6px',
                          fontSize: '0.6875rem',
                          fontWeight: 500,
                          background: colorMode === 'family' ? 'var(--bg-surface-elevated)' : 'transparent',
                          color: colorMode === 'family' ? 'var(--text-primary)' : 'var(--text-muted)',
                        }}
                      >
                        Color Family
                      </button>
                      <button
                        type="button"
                        onClick={() => onColorModeChange('similarity')}
                        style={{
                          padding: '0.25rem 0.6rem',
                          borderRadius: '6px',
                          fontSize: '0.6875rem',
                          fontWeight: 500,
                          background: colorMode === 'similarity' ? 'var(--bg-surface-elevated)' : 'transparent',
                          color: colorMode === 'similarity' ? 'var(--text-primary)' : 'var(--text-muted)',
                        }}
                      >
                        Similarity (ΔE)
                      </button>
                    </div>
                  )}
                </div>

                {colorMode === 'similarity' && onTargetHexChange && onThresholdChange ? (
                  <div
                    style={{
                      padding: '0.85rem',
                      borderRadius: '12px',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        <input
                          type="color"
                          value={targetHex}
                          onChange={(e) => onTargetHexChange(e.target.value)}
                          style={{
                            width: '26px',
                            height: '26px',
                            border: 'none',
                            borderRadius: '6px',
                            background: 'transparent',
                            cursor: 'pointer',
                          }}
                        />
                        <span className="mono-tag" style={{ fontSize: '0.75rem', color: 'var(--text-primary)' }}>
                          {targetHex.toUpperCase()}
                        </span>
                      </label>
                      <span className="mono-tag" style={{ fontSize: '0.71875rem', color: 'var(--brand-soft-text)' }}>
                        CIELAB ΔE ≤ {similarityThreshold}
                      </span>
                    </div>

                    <input
                      type="range"
                      min="5"
                      max="60"
                      value={similarityThreshold}
                      onChange={(e) => onThresholdChange(Number(e.target.value))}
                      style={{ width: '100%', accentColor: 'var(--brand-primary)', cursor: 'pointer' }}
                    />
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem' }}>
                    {COLOR_FAMILIES.map((family) => {
                      const isActive = activeFamily === family.id;
                      const count = colorCounts[family.id] ?? 0;
                      return (
                        <button
                          key={family.id}
                          type="button"
                          onClick={() => onSelectFamily(family.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '0.6rem 0.75rem',
                            borderRadius: '12px',
                            fontSize: '0.75rem',
                            fontWeight: isActive ? 600 : 400,
                            background: isActive ? 'var(--bg-surface-elevated)' : 'var(--bg-primary)',
                            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                            border: isActive ? '1px solid var(--border-focus)' : '1px solid var(--border-subtle)',
                            cursor: 'pointer',
                            minWidth: 0,
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', minWidth: 0 }}>
                            {family.hex ? (
                              <span
                                style={{
                                  width: '11px',
                                  height: '11px',
                                  borderRadius: '50%',
                                  backgroundColor: family.hex,
                                  border: '1px solid rgba(128, 128, 128, 0.35)',
                                  flexShrink: 0,
                                }}
                              />
                            ) : (
                              <span
                                style={{
                                  width: '11px',
                                  height: '11px',
                                  borderRadius: '50%',
                                  background: 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)',
                                  flexShrink: 0,
                                }}
                              />
                            )}
                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {family.label}
                            </span>
                          </div>
                          {count > 0 && (
                            <span style={{ opacity: 0.55, fontSize: '0.625rem', fontFamily: 'var(--font-mono)', marginLeft: '0.25rem' }}>
                              ({count})
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Section 2: Aspect Ratio Selector */}
            <div>
              <div className="mono-tag" style={{ color: 'var(--text-muted)', fontSize: '0.65rem', marginBottom: '0.5rem' }}>
                ASPECT RATIO
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                {FORMAT_TYPES.map((fmt) => {
                  const isActive = activeFormat === fmt.id;
                  const FmtIcon =
                    fmt.id === 'all' ? Maximize2 : fmt.id === '9:16' ? Smartphone : Monitor;
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => onSelectFormat(fmt.id)}
                      style={{
                        padding: '0.65rem 0.75rem',
                        borderRadius: '12px',
                        fontSize: '0.78125rem',
                        fontWeight: isActive ? 600 : 500,
                        background: isActive ? 'var(--brand-primary)' : 'var(--bg-primary)',
                        color: isActive ? 'var(--brand-on-primary)' : 'var(--text-secondary)',
                        border: isActive ? '1px solid var(--brand-primary)' : '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <FmtIcon size={14} />
                        <span>{fmt.label}</span>
                      </span>
                      {isActive && <Check size={14} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 3: Curated Aesthetic Tags */}
            <div>
              <div className="mono-tag" style={{ color: 'var(--text-muted)', fontSize: '0.65rem', marginBottom: '0.5rem' }}>
                CURATED TAGS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {POPULAR_TAGS.map((tag) => {
                  const isTagActive = activeTag.toLowerCase() === tag.toLowerCase();
                  const count = tagCounts[tag];
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => onSelectTag(isTagActive ? '' : tag)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        padding: '0.38rem 0.65rem',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        background: isTagActive ? 'var(--brand-soft-bg)' : 'var(--bg-primary)',
                        color: isTagActive ? 'var(--brand-soft-text)' : 'var(--text-secondary)',
                        border: isTagActive ? '1px solid var(--brand-soft-border)' : '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                      }}
                    >
                      <span>#{tag}</span>
                      {typeof count === 'number' && (
                        <span style={{ fontSize: '0.625rem', opacity: 0.5 }}>{count}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 4: Sticky Show CTA Footer */}
            <div
              style={{
                display: 'flex',
                gap: '0.75rem',
                paddingTop: '0.65rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                style={{
                  flex: 1,
                  padding: '0.8rem 1.25rem',
                  borderRadius: '14px',
                  background: 'var(--brand-primary)',
                  color: 'var(--brand-on-primary)',
                  border: 'none',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                Show {totalCount.toLocaleString()} Wallpapers
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
