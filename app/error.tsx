'use client';

import Link from 'next/link';
import { useEffect } from 'react';

/** Shown inside the normal header and footer if a page fails to render. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="section">
      <div className="wrap">
        <h1 className="h1">Something went wrong</h1>
        <p className="lede" style={{ marginTop: 20 }}>Sorry, this page couldn’t be loaded. Please try again.</p>
        <div className="btns" style={{ marginTop: 32 }}>
          <button className="btn btn-primary" type="button" onClick={() => reset()}>Try again</button>
          <Link className="btn btn-outline" href="/">Go to the home page</Link>
        </div>
      </div>
    </main>
  );
}
