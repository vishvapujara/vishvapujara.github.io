import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: '#0e0f0e',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          gap: '20px',
        }}
      >
        <div style={{ color: '#50c878', fontSize: 48, fontFamily: 'monospace', fontWeight: 700 }}>
          $ Vishva Pujara
        </div>
        <div style={{ color: '#4d6b4d', fontSize: 24, fontFamily: 'monospace' }}>
          Senior Data & Backend Engineer
        </div>
        <div style={{ color: '#d9e8d9', fontSize: 18, fontFamily: 'monospace', maxWidth: 800 }}>
          Building production data pipelines, Go & Python microservices, and enterprise API integrations.
        </div>
        <div style={{ color: '#4d6b4d', fontSize: 16, fontFamily: 'monospace', marginTop: 20 }}>
          vishvapujara.github.io
        </div>
      </div>
    ),
    { ...size }
  );
}