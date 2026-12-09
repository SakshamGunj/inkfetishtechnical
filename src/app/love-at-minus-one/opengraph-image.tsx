import { ImageResponse } from 'next/og';

export const alt = 'Love at -1°C — A National Winter Anthology 2027 by Inkfetish Publications';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '54px 64px',
          background:
            'linear-gradient(135deg, #26060A 0%, #4A0B14 42%, #7A111D 76%, #1B0407 100%)',
          color: '#FAF3EC',
          fontFamily: 'Georgia, serif',
          position: 'relative',
        }}
      >
        {/* Top Brand & Badge Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '999px',
                background: '#FFFFFF',
                color: '#9E1520',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 700,
              }}
            >
              I
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '26px',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  letterSpacing: '0.01em',
                }}
              >
                Inkfetish Publications
              </span>
              <span
                style={{
                  fontSize: '15px',
                  color: '#F5D6C6',
                  fontFamily: 'sans-serif',
                }}
              >
                3,900+ Published Authors · 216,000+ Community · 4.9/5 Google Reviews
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 22px',
              borderRadius: '999px',
              background: 'rgba(220, 238, 255, 0.16)',
              border: '1.5px solid rgba(207, 226, 244, 0.45)',
              fontSize: '15px',
              fontWeight: 700,
              color: '#E8F4FF',
              fontFamily: 'sans-serif',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            A National Winter Anthology 2027
          </div>
        </div>

        {/* Center Hero Typography */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '86px',
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: '0.02em',
              color: '#FFFFFF',
            }}
          >
            LOVE AT{' '}
            <span style={{ color: '#F7D7C4', fontStyle: 'italic', marginLeft: '20px' }}>
              -1°C
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '28px',
              fontStyle: 'italic',
              color: '#F7E7DC',
              maxWidth: '920px',
              lineHeight: 1.35,
            }}
          >
            “Some hearts freeze before they ever break.” — Calling 200 Writers to Become Published Co-Authors.
          </div>
        </div>

        {/* Bottom Feature Pills & Launch Date */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.18)',
            paddingTop: '24px',
            fontFamily: 'sans-serif',
          }}
        >
          <div style={{ display: 'flex', gap: '12px' }}>
            {[
              'Official ISBN',
              'Amazon & Flipkart',
              'Personal Author Website',
              '₹10,000 Solo Book Credit',
            ].map((pill) => (
              <div
                key={pill}
                style={{
                  display: 'flex',
                  padding: '8px 16px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#FFFFFF',
                }}
              >
                {pill}
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '16px',
              fontWeight: 700,
              color: '#F7D7C4',
              letterSpacing: '0.04em',
            }}
          >
            inkfetish.in/love-at-minus-one
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
