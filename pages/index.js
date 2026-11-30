import Head from 'next/head';
import CaseFiles from '../components/CaseFiles';
import Contact from '../components/Contact';
import Engagements from '../components/Engagements';
import EvidenceBoard from '../components/EvidenceBoard';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Nav from '../components/Nav';
import OffTheRecord from '../components/OffTheRecord';
import Skills from '../components/Skills';
import profile from '../data/profile.json';
import { experience } from '../lib/experience';
import { SITE_URL } from '../lib/site';
import { useToday } from '../lib/useToday';

const TITLE = `${profile.name} · ${profile.title}, ${profile.departmentShort}`;
const DESCRIPTION =
  `${profile.fullName}: ${profile.title} leading software development at Kenya's State Department for ICT & Digital Economy. ` +
  'Secure government platforms, backend systems and APIs in Python, PHP and Go.';

// Structured data for search engines and link previews. Public facts only (SECURITY.md §5).
const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  alternateName: profile.name,
  jobTitle: profile.title,
  url: SITE_URL,
  image: `${SITE_URL}/images/photo.jpg`,
  worksFor: { '@type': 'GovernmentOrganization', name: profile.department },
  address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Multimedia University of Kenya' },
  knowsAbout: ['Python', 'Django', 'PHP', 'Laravel', 'Go', 'PostgreSQL', 'API design', 'Digital government'],
  sameAs: [profile.linkedin, profile.github],
};

export async function getStaticProps() {
  return { props: { builtAt: new Date().toISOString() } };
}

export default function Home({ builtAt }) {
  const today = useToday(builtAt);
  const exp = experience(profile.careerStart, today);

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content={profile.fullName} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:image" content={`${SITE_URL}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${profile.name}, ${profile.title}`} />
        <meta property="profile:first_name" content="Sylvester" />
        <meta property="profile:last_name" content="Otieno" />
        <meta name="twitter:card" content="summary_large_image" />
        <script
          type="application/ld+json"
          // JSON.stringify output with "<" escaped cannot close the script element.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, '\\u003c') }}
        />
      </Head>

      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />

      <main id="main" tabIndex={-1}>
        <Hero exp={exp} />
        <EvidenceBoard />
        <CaseFiles />
        <Skills />
        <Engagements />
        <OffTheRecord />
        <Contact />
      </main>

      <Footer year={today.slice(0, 4)} />
    </>
  );
}
