import { Special_Elite, Courier_Prime, DM_Sans, Fraunces } from 'next/font/google';
import '../styles/globals.css';

// Self-hosted at build time: no request to Google from the visitor's browser (SECURITY.md §4).
const typewriter = Special_Elite({ weight: '400', subsets: ['latin'], variable: '--font-typewriter', display: 'swap' });
const mono = Courier_Prime({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-mono', display: 'swap' });
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
// Editorial serif for the lifestyle and business register (UI_DESIGN_CORE.md §3).
const serif = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-serif', display: 'swap' });

export default function App({ Component, pageProps }) {
  return (
    <div className={`app ${typewriter.variable} ${mono.variable} ${sans.variable} ${serif.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
