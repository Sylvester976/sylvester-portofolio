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
    const [hovered, setHovered] = useState(null);

    function goto(id) {
        if (typeof window === 'undefined') return;
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActive(id);
    }

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) setActive(e.target.id);
            });
        }, { threshold: 0.4 });

        links.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) obs.observe(el);
        });

        return () => obs.disconnect();
    }, []);

    return (
        <nav style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
            height: '56px', background: '#1a1612',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0 2.5rem', borderBottom: '3px solid #c0392b',
        }}>
            <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'12px', color:'#f5f0e8', letterSpacing:'.18em', opacity:.8 }}>
                STATE DEPT. OF ICT &amp; DIGITAL ECONOMY
            </div>

            <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#c0392b', letterSpacing:'.14em' }}>
                CASE FILE #{profile.caseFile}
            </div>

            <div style={{ display:'flex', gap:'2rem' }}>
                {links.map(({ label, id }) => (
                    <button
                        key={id}
                        onClick={() => goto(id)}
                        onMouseEnter={() => setHovered(id)}
                        onMouseLeave={() => setHovered(null)}
                        style={{
                            fontFamily:"'Courier Prime',monospace", fontSize:'11px',
                            color: (active === id || hovered === id) ? '#f5f0e8' : 'rgba(245,240,232,.4)',
                            cursor:'pointer', letterSpacing:'.12em', textTransform:'uppercase',
                            border:'none', background:'none', transition:'color .2s', padding:0,
                        }}
                    >
                        {label}
                    </button>
                ))}
            </div>
        </nav>
    );
}