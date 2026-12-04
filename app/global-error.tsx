'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import './globals.css';

/**
 * Last-resort error screen, used only if the root layout itself fails.
 * It replaces the whole document, so it renders its own <html> and <body>.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>Something went wrong — Pickup Junk Dubai</title>
        <meta name="robots" content="noindex" />
      </head>
      <body>
        <main id="main" className="section">
          <div className="wrap">
            <h1 className="h1">Something went wrong</h1>
            <p className="lede" style={{ marginTop: 20 }}>Sorry, the site couldn’t be loaded. Please try again.</p>
            <div className="btns" style={{ marginTop: 32 }}>
              <button className="btn btn-primary" type="button" onClick={() => reset()}>Try again</button>
              <Link className="btn btn-outline" href="/">Go to the home page</Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
