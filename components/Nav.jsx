import { useEffect, useState } from 'react';
import profile from '../data/profile.json';

const links = [
  { label: 'Dossier',    id: 's-hero' },
  { label: 'Evidence',   id: 's-about' },
  { label: 'Case Files', id: 's-projects' },
  { label: 'Inventory',  id: 's-skills' },
  { label: 'Dispatch',   id: 's-contact' },
];

export default function Nav() {
  const [active, setActive] = useState('s-hero');
  const [menuOpen, setMenuOpen] = useState(false);

  function goto(id) {
    if (typeof window === 'undefined') return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActive(id);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.4 });
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        height: '56px', background: '#1a1612',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 1.5rem', borderBottom: '3px solid #c0392b',
      }}>
        {/* logo */}
        <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#f5f0e8', letterSpacing:'.14em', opacity:.8 }}>
          ICT &amp; DIGITAL ECONOMY
        </div>

        {/* desktop links */}
        <div style={{ display:'flex', gap:'1.5rem', '@media(max-width:640px)':{display:'none'} }} className="desktop-nav">
          {links.map(({ label, id }) => (
            <button key={id} onClick={() => goto(id)} style={{
              fontFamily:"'Courier Prime',monospace", fontSize:'11px',
              color: active === id ? '#f5f0e8' : 'rgba(245,240,232,.4)',
              cursor:'pointer', letterSpacing:'.1em', textTransform:'uppercase',
              border:'none', background:'none', transition:'color .2s', padding:0,
            }}>{label}</button>
          ))}
        </div>

        {/* hamburger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="hamburger"
          style={{ display:'none', flexDirection:'column', gap:'5px', background:'none', border:'none', cursor:'pointer', padding:'4px' }}
        >
          {[0,1,2].map(i => (
            <div key={i} style={{ width:'22px', height:'2px', background: menuOpen && i===1 ? 'transparent' : '#f5f0e8', transition:'all .2s',
              transform: menuOpen ? (i===0 ? 'rotate(45deg) translate(5px,5px)' : i===2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none') : 'none'
            }} />
          ))}
        </button>
      </nav>

      {/* mobile menu */}
      {menuOpen && (
        <div style={{
          position:'fixed', top:'56px', left:0, right:0, zIndex:199,
          background:'#1a1612', borderBottom:'2px solid #c0392b',
          padding:'1rem 1.5rem', display:'flex', flexDirection:'column', gap:'0',
        }}>
          {links.map(({ label, id }) => (
            <button key={id} onClick={() => goto(id)} style={{
              fontFamily:"'Courier Prime',monospace", fontSize:'12px',
              color: active === id ? '#c0392b' : 'rgba(245,240,232,.6)',
              cursor:'pointer', letterSpacing:'.12em', textTransform:'uppercase',
              border:'none', background:'none', padding:'.75rem 0',
              borderBottom:'1px solid rgba(255,255,255,.05)',
              textAlign:'left', width:'100%',
            }}>{label}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
