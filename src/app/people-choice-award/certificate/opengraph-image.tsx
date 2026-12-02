import { ImageResponse } from 'next/og';

export const alt =
  "People's Choice Award 2026 — Official Merit Certificate Portal by Inkfetish Publication";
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
          padding: '28px',
          background:
            'linear-gradient(135deg, #070605 0%, #150F07 42%, #24180A 74%, #0B0804 100%)',
          fontFamily: 'serif',
        }}
      >
        {/* Inner Gold Frame */}
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '44px 56px',
            borderRadius: '24px',
            border: '2px solid rgba(212, 175, 55, 0.55)',
            background:
              'linear-gradient(180deg, rgba(28, 20, 9, 0.72) 0%, rgba(12, 9, 5, 0.92) 100%)',
            color: '#F5EFE2',
          }}
        >
          {/* Top Row */}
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
                  width: '54px',
                  height: '54px',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg, #BF953F 0%, #FCF6BA 50%, #AA771C 100%)',
                  color: '#0A0703',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  fontWeight: 900,
                  fontFamily: 'sans-serif',
                }}
              >
                I
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontSize: '26px',
                    fontWeight: 800,
                    color: '#FCF6BA',
                    letterSpacing: '0.02em',
                  }}
                >
                  Inkfetish Publication
                </span>
                <span
                  style={{
                    fontSize: '15px',
                    color: '#C9B387',
                    fontFamily: 'sans-serif',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                  }}
                >
                  OFFICIAL LITERARY RECOGNITION
                </span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px 24px',
                borderRadius: '999px',
                background: 'rgba(212, 175, 55, 0.14)',
                border: '1.5px solid rgba(212, 175, 55, 0.55)',
                fontSize: '16px',
                fontFamily: 'sans-serif',
                fontWeight: 800,
                letterSpacing: '0.12em',
                color: '#FCF6BA',
              }}
            >
              OFFICIAL MERIT CERTIFICATE
            </div>
          </div>

          {/* Center Hero Copy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                display: 'flex',
                fontSize: '22px',
                fontFamily: 'sans-serif',
                fontWeight: 800,
                letterSpacing: '0.2em',
                color: '#D4AF37',
              }}
            >
              PEOPLE&apos;S CHOICE AWARD 2026
            </div>

            <div
              style={{
                display: 'flex',
                fontSize: '64px',
                fontWeight: 900,
                lineHeight: 1.08,
                color: '#FFFFFF',
                letterSpacing: '-0.01em',
              }}
            >
              Congratulations! Your Merit Certificate is Ready
            </div>

            <div
              style={{
                display: 'flex',
                fontSize: '25px',
                fontFamily: 'sans-serif',
                fontWeight: 500,
                color: '#D7CBB3',
                lineHeight: 1.35,
              }}
            >
              Search your writer name to instantly view and download your official Certificate PDF.
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '20px 28px',
              borderRadius: '18px',
              background: 'rgba(212, 175, 55, 0.08)',
              border: '1.5px solid rgba(212, 175, 55, 0.35)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span
                style={{
                  fontSize: '13px',
                  fontFamily: 'sans-serif',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: '#C5A059',
                }}
              >
                INSTANT DOWNLOAD PORTAL
              </span>
              <span
                style={{
                  fontSize: '22px',
                  fontFamily: 'sans-serif',
                  fontWeight: 700,
                  color: '#F5EFE2',
                }}
              >
                inkfetish.in/people-choice-award/certificate
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '14px 30px',
                borderRadius: '999px',
                background: 'linear-gradient(90deg, #BF953F 0%, #FCF6BA 52%, #AA771C 100%)',
                color: '#0A0703',
                fontSize: '22px',
                fontFamily: 'sans-serif',
                fontWeight: 900,
              }}
            >
              Get Your Certificate →
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
