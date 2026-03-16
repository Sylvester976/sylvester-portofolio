import { useState } from 'react';
import projects from '../data/projects.json';
import FolderModal from './FolderModal';

const stripeColors = {
  f1: '#c0392b', f2: '#1a4a6b', f3: '#1a5a2a', f4: '#5a3a1a', f5: '#4a1a5a',
};

function FolderCard({ project, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onClick(project)}
      style={{ position:'relative', cursor:'pointer' }}
    >
      <div
        style={{
          transform: hovered ? 'translateY(-4px) rotate(0.3deg)' : 'translateY(0)',
          boxShadow: hovered ? '6px 12px 36px rgba(30,20,5,.3)' : '3px 5px 18px rgba(30,20,5,.18)',
          transition: 'transform .25s cubic-bezier(.4,0,.2,1), box-shadow .25s',
          border: '1px solid #c8b89a', position:'relative',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* flap */}
        <div style={{ position:'relative', height:'34px', background:'#ede5d0', border:'1px solid #c8b89a', borderBottom:'none', display:'flex', alignItems:'flex-end', padding:'0 14px 5px', zIndex:3 }}>
          <div style={{ position:'absolute', top:'-24px', left:'16px', height:'26px', width:'88px', background:'#ede5d0', border:'1px solid #c8b89a', borderBottom:'none', display:'flex', alignItems:'center', padding:'0 8px', borderRadius:'4px 4px 0 0' }}>
            <span style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#9a8f7f', letterSpacing:'.12em' }}>{project.caseNumber}</span>
          </div>
          <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#9a8f7f', letterSpacing:'.12em', overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis', maxWidth:'100%' }}>{project.operation}</div>
        </div>

        {/* stripe */}
        <div style={{ height:'6px', background: stripeColors[project.folderClass] }} />

        {/* paperclip */}
        <div style={{ position:'absolute', top:'12px', right:'12px', width:'12px', height:'32px', border:'2px solid #c9b99a', borderBottom:'none', borderRadius:'4px 4px 0 0', opacity:.7, zIndex:4 }} />

        {/* content */}
        <div style={{ padding:'1.25rem 1.25rem 1.1rem', background:'#f5f0e8' }}>
          <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#9a8f7f', letterSpacing:'.16em', marginBottom:'.5rem' }}>{project.period}</div>
          <div style={{ fontFamily:"'Special Elite',serif", fontSize:'20px', color:'#1a1612', marginBottom:'.45rem', lineHeight:1.1 }}>{project.title}</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:'13px', color:'#4a4035', lineHeight:1.6, marginBottom:'.85rem' }}>{project.shortDesc}</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'5px', marginBottom:'.85rem' }}>
            {project.tags.map((tag, i) => (
              <span key={i} style={{ fontFamily:"'Courier Prime',monospace", fontSize:'10px', color:'#4a4035', border:'1px solid #c8b89a', padding:'2px 7px', letterSpacing:'.05em' }}>{tag}</span>
            ))}
          </div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', borderTop:'1px dashed #c8b89a', paddingTop:'.75rem', flexWrap:'wrap', gap:'.5rem' }}>
            <span style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', letterSpacing:'.14em', padding:'2px 7px', border:'1px solid', color: project.statusType === 'live' ? '#1a5a2a' : '#c0392b', borderColor: project.statusType === 'live' ? '#1a5a2a' : '#c0392b' }}>
              {project.status}
            </span>
            <span style={{ fontFamily:"'Courier Prime',monospace", fontSize:'10px', color: hovered ? '#1a1612' : '#9a8f7f', letterSpacing:'.1em', transition:'color .2s', display:'flex', alignItems:'center', gap:'4px' }}>
              Open file <span style={{ display:'inline-block', transform: hovered ? 'translateY(-3px)' : 'translateY(0)', transition:'transform .3s' }}>↑</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CaseFiles() {
  const [active, setActive] = useState(null);

  return (
    <section id="s-projects" style={{ padding:'5rem 1.25rem 6rem', background:'#f5f0e8', borderTop:'4px solid #1a1612' }}>
      <div style={{ maxWidth:'1100px', margin:'0 auto' }}>

        <div style={{ display:'flex', alignItems:'flex-start', gap:'1rem', marginBottom:'2.5rem' }}>
          <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#9a8f7f', letterSpacing:'.18em', paddingTop:'4px', flexShrink:0 }}>03 —</div>
          <div>
            <div style={{ fontFamily:"'Special Elite',serif", fontSize:'clamp(24px,5vw,42px)', color:'#1a1612', lineHeight:1 }}>Case Files</div>
            <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#9a8f7f', letterSpacing:'.12em', marginTop:'.4rem' }}>CLICK A FOLDER TO OPEN · LIVE GOVERNMENT & ENTERPRISE SYSTEMS</div>
          </div>
        </div>

        {/* fully responsive grid — 1 col mobile, 2 col tablet, 3 col desktop */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'2rem' }}>
          {projects.map((project) => (
            <FolderCard key={project.id} project={project} onClick={setActive} />
          ))}
        </div>

      </div>

      <FolderModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
