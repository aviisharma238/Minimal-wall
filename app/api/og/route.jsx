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
          backgroundColor: '#000000',
          backgroundImage: 'linear-gradient(135deg, #000000 0%, #004A6B 48%, #00638E 78%, #8CB9CC 100%)',
          color: '#FFFFFF',
          padding: '64px 72px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Subtle Ambient Background Bloom */}
        <div
          style={{
            position: 'absolute',
            top: '-140px',
            right: '-80px',
            width: '540px',
            height: '540px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(191,216,227,0.28) 0%, rgba(0,0,0,0) 70%)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-140px',
            left: '-60px',
            width: '460px',
            height: '460px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(0,99,142,0.45) 0%, rgba(0,0,0,0) 70%)',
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
              width: '16px',
              height: '16px',
              borderRadius: '9999px',
              backgroundColor: '#BFD8E3',
              border: '2px solid #00638E',
              display: 'flex',
            }}
          />
          <span
            style={{
              fontSize: '26px',
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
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
              color: '#FFFFFF',
              display: 'flex',
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: '28px',
              fontWeight: 400,
              color: '#BFD8E3',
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
                  backgroundColor: '#141414',
                  border: '1px solid rgba(191,216,227,0.24)',
                  fontSize: '18px',
                  color: '#BFD8E3',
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
