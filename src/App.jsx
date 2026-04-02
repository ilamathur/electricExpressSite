import { useEffect, useState } from 'react';

const SITE_URL = 'https://www.elektrikexpress.com/';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    document.title = 'Elektrik Express Urban Mobility Fintech Solutions';
  }, []);

  return (
    <main className="mirror-shell" aria-label="Elektrik Express website mirror">
      {!isLoaded && !hasError ? (
        <div className="mirror-status" role="status" aria-live="polite">
          <div className="mirror-spinner" aria-hidden="true" />
          <p>Loading elektrikexpress.com</p>
        </div>
      ) : null}

      {hasError ? (
        <section className="mirror-status" aria-live="polite">
          <h1>Unable to load elektrikexpress.com</h1>
          <p>
            The live site did not render inside the local preview. Open the source site directly to
            confirm the latest design.
          </p>
          <a className="mirror-link" href={SITE_URL} target="_blank" rel="noreferrer">
            Open elektrikexpress.com
          </a>
        </section>
      ) : (
        <iframe
          className={`mirror-frame${isLoaded ? ' is-ready' : ''}`}
          src={SITE_URL}
          title="Elektrik Express"
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
        />
      )}
    </main>
  );
}
