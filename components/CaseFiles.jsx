import { useState } from 'react';
import projects from '../data/projects.json';
import FolderModal from './FolderModal';

const stripeColors = {
    f1: '#c0392b',
    f2: '#1a4a6b',
    f3: '#1a5a2a',
    f4: '#5a3a1a',
    f5: '#4a1a5a',
};

function FolderCard({ project, index, onClick }) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onClick={() => onClick(project)}
            style={{
                position: 'relative', cursor: 'pointer',
                marginTop: index === 1 ? '28px' : 0,
            }}
        >
            <div
                style={{
                    transform: hovered ? 'translateY(-5px) rotate(0.4deg)' : 'translateY(0)',
                    boxShadow: hovered ? '8px 16px 48px rgba(30,20,5,.35)' : '3px 5px 18px rgba(30,20,5,.18)',
                    transition: 'transform .25s cubic-bezier(.4,0,.2,1), box-shadow .25s',
                    border: '1px solid #c8b89a',
                    position: 'relative',
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* flap */}
                <div style={{
                    position: 'relative', height: '36px',
                    background: '#ede5d0', border: '1px solid #c8b89a',
                    borderBottom: 'none', display: 'flex', alignItems: 'flex-end',
                    padding: '0 16px 6px', zIndex: 3,
                }}>
                    <div style={{
                        position: 'absolute', top: '-26px', left: '18px',
                        height: '28px', width: '96px',
                        background: '#ede5d0', border: '1px solid #c8b89a',
                        borderBottom: 'none', display: 'flex', alignItems: 'center',
                        padding: '0 10px', borderRadius: '4px 4px 0 0',
                    }}>
            <span style={{ fontFamily: "'Courier Prime', monospace", fontSize: '9px', color: '#9a8f7f', letterSpacing: '.14em' }}>
              {project.caseNumber}
            </span>
                    </div>
                    <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '9px', color: '#9a8f7f', letterSpacing: '.14em' }}>
                        {project.operation}
                    </div>
                </div>

                {/* color stripe */}
                <div style={{ height: '7px', background: stripeColors[project.folderClass] }} />

                {/* paperclip */}
                <div style={{
                    position: 'absolute', top: '14px', right: '14px',
                    width: '13px', height: '36px',
                    border: '2px solid #c9b99a', borderBottom: 'none',
                    borderRadius: '4px 4px 0 0', opacity: .7, zIndex: 4,
                }} />

                {/* preview */}
                <div style={{ padding: '1.4rem 1.4rem 1.25rem', background: '#f5f0e8' }}>
                    <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '9px', color: '#9a8f7f', letterSpacing: '.18em', marginBottom: '.65rem' }}>
                        {project.period}
                    </div>
                    <div style={{ fontFamily: "'Special Elite', serif", fontSize: '22px', color: '#1a1612', marginBottom: '.5rem', lineHeight: 1.1 }}>
                        {project.title}
                    </div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#4a4035', lineHeight: 1.6, marginBottom: '1rem' }}>
                        {project.shortDesc}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '1rem' }}>
                        {project.tags.map((tag, i) => (
                            <span key={i} style={{ fontFamily: "'Courier Prime', monospace", fontSize: '10px', color: '#4a4035', border: '1px solid #c8b89a', padding: '2px 8px', letterSpacing: '.06em' }}>
                {tag}
              </span>
                        ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px dashed #c8b89a', paddingTop: '.85rem' }}>
            <span style={{
                fontFamily: "'Courier Prime', monospace", fontSize: '9px',
                letterSpacing: '.14em', padding: '2px 8px', border: '1px solid',
                color: project.statusType === 'live' ? '#1a5a2a' : '#c0392b',
                borderColor: project.statusType === 'live' ? '#1a5a2a' : '#c0392b',
            }}>
              {project.status}
            </span>
                        <span style={{
                            fontFamily: "'Courier Prime', monospace", fontSize: '10px',
                            color: hovered ? '#1a1612' : '#9a8f7f',
                            letterSpacing: '.1em', display: 'flex', alignItems: 'center', gap: '5px',
                            transition: 'color .2s',
                        }}>
              Open file{' '}
                            <span style={{ display: 'inline-block', transform: hovered ? 'translateY(-3px)' : 'translateY(0)', transition: 'transform .3s' }}>↑</span>
            </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function CaseFiles() {
    const [active, setActive] = useState(null);
    const row1 = projects.slice(0, 3);
    const row2 = projects.slice(3);

    return (
        <section id="s-projects" style={{ padding: '6rem 2rem 8rem', background: '#f5f0e8', borderTop: '4px solid #1a1612' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

                {/* header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '3rem' }}>
                    <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '11px', color: '#9a8f7f', letterSpacing: '.18em', paddingTop: '4px' }}>03 —</div>
                    <div>
                        <div style={{ fontFamily: "'Special Elite', serif", fontSize: 'clamp(26px,4vw,42px)', color: '#1a1612', lineHeight: 1 }}>Case Files</div>
                        <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '12px', color: '#9a8f7f', letterSpacing: '.14em', marginTop: '.4rem' }}>
                            CLICK A FOLDER TO OPEN &nbsp;·&nbsp; LIVE GOVERNMENT & ENTERPRISE SYSTEMS
                        </div>
                    </div>
                </div>

                {/* row 1 */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2.5rem', alignItems: 'start' }}>
                    {row1.map((project, i) => (
                        <FolderCard key={project.id} project={project} index={i} onClick={setActive} />
                    ))}
                </div>

                {/* row 2 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
                    {row2.map((project, i) => (
                        <FolderCard key={project.id} project={project} index={i} onClick={setActive} />
                    ))}
                </div>

            </div>

            <FolderModal project={active} onClose={() => setActive(null)} />
        </section>
    );
}