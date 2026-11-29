import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get('title') || 'Curated Visual Silence').slice(0, 60);
  const subtitle = (
    searchParams.get('subtitle') || '1,368 Minimalist 4K Wallpapers • CIELAB Color Science'
  ).slice(0, 90);

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0B0C0E',
          color: '#F4F5F7',
          padding: '64px 72px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Subtle Ambient Background Bloom */}
        <div
          style={{
            position: 'absolute',
            top: '-120px',
            right: '-80px',
            width: '520px',
            height: '520px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(42,92,138,0.45) 0%, rgba(11,12,14,0) 70%)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-140px',
            left: '-60px',
            width: '440px',
            height: '440px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(106,74,100,0.32) 0%, rgba(11,12,14,0) 70%)',
            display: 'flex',
          }}
        />

        {/* Brand Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '9999px',
              backgroundColor: '#F4F5F7',
              display: 'flex',
            }}
          />
          <span
            style={{
              fontSize: '26px',
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: '#F4F5F7',
            }}
          >
            minimal.wall
          </span>
        </div>

        {/* Center Title & Subtitle */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '960px',
          }}
        >
          <div
            style={{
              fontSize: '68px',
              fontWeight: 700,
              letterSpacing: '-0.035em',
              lineHeight: 1.08,
              color: '#F4F5F7',
              display: 'flex',
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: '28px',
              fontWeight: 400,
              color: '#9DA1A8',
              display: 'flex',
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Bottom Feature Badges */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          {['4K – 8K RAW', 'CIELAB ΔE Matching', 'Desktop • Mobile • Ultrawide', 'CloudFront CDN'].map(
            (badge) => (
              <div
                key={badge}
                style={{
                  display: 'flex',
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  backgroundColor: '#131518',
                  border: '1px solid rgba(255,255,255,0.12)',
                  fontSize: '18px',
                  color: '#D1D5DB',
                }}
              >
                {badge}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
