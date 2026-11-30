import Head from 'next/head';
import Link from 'next/link';
import Monogram from '../components/Monogram';

export default function NotFound() {
  return (
    <>
      <Head>
        <title>File not found · Sylvester Otieno</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="on-ink" style={{ minHeight: '100svh', display: 'grid', placeItems: 'center', background: 'var(--ink)', color: 'var(--on-ink)', padding: '2rem 1.25rem', textAlign: 'center' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'center' }}><Monogram size={56} /></div>
          <p className="kicker" style={{ color: 'var(--red-on-ink)', marginTop: '1.5rem' }}>Error 404 · Record missing</p>
          <h1 style={{ fontFamily: 'var(--font-typewriter), serif', fontWeight: 400, fontSize: 'clamp(32px, 6vw, 52px)', marginTop: '.5rem' }}>
            This file has been shredded.
          </h1>
          <p style={{ color: 'var(--on-ink-2)', marginTop: '.75rem' }}>The page you asked for is not in the archive.</p>
          <Link className="btn btn--paper" href="/" style={{ marginTop: '2rem' }}>Back to the dossier</Link>
        </div>
      </main>
    </>
  );
}
