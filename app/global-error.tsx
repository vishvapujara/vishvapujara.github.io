'use client';

import { useEffect } from 'react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ background: '#0e0f0e', color: '#d9e8d9', fontFamily: 'monospace', padding: '4rem 2rem' }}>
        <h1 style={{ color: '#50c878', fontSize: '3rem', margin: '0 0 1rem' }}>Fatal Error</h1>
        <p style={{ color: '#4d6b4d', margin: '0 0 2rem' }}>{error.message}</p>
        <button
          onClick={reset}
          style={{
            background: 'none',
            border: '1px solid #50c878',
            color: '#50c878',
            fontFamily: 'monospace',
            padding: '0.5rem 1rem',
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
