import Head from 'next/head';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import EvidenceBoard from '../components/EvidenceBoard';
import CaseFiles from '../components/CaseFiles';
import Skills from '../components/Skills';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Head>
        <title>Sylvester Otieno — ICT Officer & Software Developer</title>
        <meta name="description" content="Portfolio of Sylvester Otieno Nyabenge — ICT Officer & Software Developer at the State Department of ICT and Digital Economy, Kenya." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Nav />

      <main>
        <Hero />
        <EvidenceBoard />
        <CaseFiles />
        <Skills />
        <Contact />
      </main>

      <footer style={{ background:'#1a1612', padding:'1.25rem 1.5rem', display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'3px solid #c0392b', flexWrap:'wrap', gap:'.75rem' }}>
        <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'10px', color:'rgba(245,240,232,.3)', letterSpacing:'.1em' }}>
          SYLVESTER OTIENO NYABENGE · ICT OFFICER & SOFTWARE DEVELOPER · NAIROBI
        </div>
        <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'10px', color:'rgba(245,240,232,.2)', letterSpacing:'.1em' }}>
          FILE #ICT-001-SO · 2025
        </div>
      </footer>
    </>
  );
}
