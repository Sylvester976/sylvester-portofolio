import { useEffect, useState } from 'react';
import profile from '../data/profile.json';
import Monogram from './Monogram';
import styles from './Nav.module.css';

export const SECTIONS = [
  { label: 'Dossier', id: 's-hero' },
  { label: 'Evidence', id: 's-about' },
  { label: 'Case files', id: 's-projects' },
  { label: 'Inventory', id: 's-skills' },
  { label: 'Engagements', id: 's-business' },
  { label: 'Off the record', id: 's-life' },
  { label: 'Dispatch', id: 's-contact' },
];

export default function Nav() {
  const [active, setActive] = useState('s-hero');
  const [menuOpen, setMenuOpen] = useState(false);

  // The active link follows whichever section crosses the middle of the viewport, which
  // also works for sections taller than the screen.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const links = SECTIONS.map(({ label, id }) => (
    <li key={id}>
      <a
        href={`#${id}`}
        className={styles.link}
        aria-current={active === id ? 'location' : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {label}
      </a>
    </li>
  ));

  return (
    <header className={`${styles.bar} on-ink`}>
      <a href="#s-hero" className={styles.brand} aria-label={`${profile.name}, back to top`}>
        <Monogram size={30} />
        <span className={styles.brandText}>
          <span className={styles.brandName}>{profile.name}</span>
          <span className={styles.brandRole}>{profile.title}</span>
        </span>
      </a>

      <nav aria-label="Sections" className={styles.desktop}>
        <ul>{links}</ul>
      </nav>

      <button
        type="button"
        className={styles.burger}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((o) => !o)}
        data-open={menuOpen ? '' : undefined}
      >
        <span /><span /><span />
      </button>

      <nav id="mobile-menu" aria-label="Sections" className={styles.mobile} hidden={!menuOpen}>
        <ul>{links}</ul>
      </nav>
    </header>
  );
}
