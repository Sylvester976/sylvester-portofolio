import { useEffect, useRef, useState } from 'react';

export default function FolderModal({ project, onClose }) {
  const overlayRef = useRef(null);
  const cardRef = useRef(null);
  const flapRef = useRef(null);
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    if (!project) return;
    setCurrentProject(project);
    const overlay = overlayRef.current;
    const flap = flapRef.current;
    if (!overlay || !flap) return;
    overlay.style.display = 'flex';
    flap.style.animation = 'none';
    void flap.offsetWidth;
    flap.style.animation = '';
    overlay.querySelectorAll('.fo-doc').forEach(d => {
      d.style.animation = 'none'; void d.offsetWidth; d.style.animation = '';
    });
    document.body.style.overflow = 'hidden';
  }, [project]);

  function close() {
    const card = cardRef.current;
    const overlay = overlayRef.current;
    if (!card || !overlay) return;
    card.classList.add('closing');
    card.addEventListener('animationend', () => {
      overlay.style.display = 'none';
      card.classList.remove('closing');
      document.body.style.overflow = '';
      onClose();
    }, { once: true });
  }

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && project) close(); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project]);

  const cp = currentProject;

  return (
    <div ref={overlayRef} style={{
      display:'none', position:'fixed', inset:0, zIndex:500,
      background:'rgba(20,14,8,.82)', backdropFilter:'blur(4px)',
      alignItems:'flex-start', justifyContent:'center',
      padding:'1rem', overflowY:'auto',
    }}>
      <div onClick={close} style={{ position:'fixed', inset:0, zIndex:-1 }} />

      {cp && (
        <div ref={cardRef} className="fo-card" style={{ marginTop:'4rem', marginBottom:'2rem' }}>

          {/* flap */}
          <div ref={flapRef} className="fo-flap" style={{ borderTop:`6px solid ${cp.color}` }}>
            <div style={{ position:'absolute', top:'-26px', left:'16px', height:'26px', width:'88px', background:'#ede5d0', border:'1px solid #c8b89a', borderBottom:'none', display:'flex', alignItems:'center', padding:'0 8px', borderRadius:'4px 4px 0 0' }}>
              <span style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#9a8f7f', letterSpacing:'.12em' }}>{cp.caseNumber}</span>
            </div>
            <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'10px', color:'#4a4035', letterSpacing:'.14em', overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis', flex:1, marginRight:'1rem' }}>
              {cp.operation} · {cp.status}
            </div>
            <button onClick={close} style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#9a8f7f', cursor:'pointer', letterSpacing:'.1em', border:'1px solid #c8b89a', padding:'5px 12px', background:'transparent', flexShrink:0, whiteSpace:'nowrap' }}
              onMouseEnter={e => { e.target.style.background='#1a1612'; e.target.style.color='#f5f0e8'; }}
              onMouseLeave={e => { e.target.style.background='transparent'; e.target.style.color='#9a8f7f'; }}
            >✕ CLOSE</button>
          </div>

          {/* stripe */}
          <div style={{ height:'5px', background: cp.color }} />

          {/* body — stacks on mobile */}
          <div style={{ padding:'1.5rem', display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))', gap:'1.25rem' }}>

            {/* Doc A */}
            <div className="fo-doc">
              <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#9a8f7f', letterSpacing:'.14em', borderBottom:'1px solid #c8b89a', paddingBottom:'.5rem', marginBottom:'.75rem', display:'flex', justifyContent:'space-between' }}>
                <span>OPERATION BRIEF</span><span>DOC-{cp.caseNumber.split('-')[1]}-A</span>
              </div>
              {cp.brief.map((item, i) => (
                <div key={i} style={{ display:'flex', gap:'.5rem', marginBottom:'.5rem', alignItems:'baseline' }}>
                  <div style={{ color:'#c0392b', fontSize:'13px', flexShrink:0 }}>›</div>
                  <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'12px', color:'#4a4035', lineHeight:1.6 }}>
                    <strong>{item.label}:</strong> {item.value}
                  </div>
                </div>
              ))}
              <div style={{ display:'flex', gap:'1.25rem', marginTop:'.85rem', flexWrap:'wrap', paddingTop:'.75rem', borderTop:'1px dashed #c8b89a' }}>
                {cp.stats.map((st, i) => (
                  <div key={i} style={{ textAlign:'center' }}>
                    <div style={{ fontFamily:"'Special Elite',serif", fontSize:'20px', color:'#1a1612' }}>{st.num}</div>
                    <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#9a8f7f', letterSpacing:'.1em', marginTop:'1px' }}>{st.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Doc B */}
            <div className="fo-doc">
              <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#9a8f7f', letterSpacing:'.14em', borderBottom:'1px solid #c8b89a', paddingBottom:'.5rem', marginBottom:'.75rem', display:'flex', justifyContent:'space-between' }}>
                <span>TECHNICAL DOSSIER</span><span>DOC-{cp.caseNumber.split('-')[1]}-B</span>
              </div>
              <div style={{ background:'#ede5d0', border:'1px solid #c8b89a', height:'90px', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#c9b99a', letterSpacing:'.1em', textAlign:'center', lineHeight:1.7, marginBottom:'.75rem', position:'relative' }}>
                <div style={{ position:'absolute', top:'-6px', left:'50%', transform:'translateX(-50%)', width:'26px', height:'9px', background:'#bbb', borderRadius:'2px 2px 0 0', borderBottom:'2px solid #999' }} />
                {cp.evidence.split('\n').map((line, i) => <span key={i} style={{ display:'block' }}>{line}</span>)}
              </div>
              {cp.technical.map((item, i) => (
                <div key={i} style={{ display:'flex', gap:'.5rem', marginBottom:'.5rem', alignItems:'baseline' }}>
                  <div style={{ color:'#c0392b', fontSize:'13px', flexShrink:0 }}>›</div>
                  <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'12px', color:'#4a4035', lineHeight:1.6 }}>
                    <strong>{item.label}:</strong> {item.value}
                  </div>
                </div>
              ))}
            </div>

            {/* footer */}
            <div style={{ gridColumn:'1 / -1', borderTop:'1px dashed #c8b89a', paddingTop:'.85rem', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'.75rem' }}>
              <div style={{ display:'flex', flexWrap:'wrap', gap:'5px' }}>
                {cp.tags.map((tag, i) => (
                  <span key={i} style={{ fontFamily:"'Courier Prime',monospace", fontSize:'10px', color:'#4a4035', border:'1px solid #c8b89a', padding:'2px 7px', letterSpacing:'.05em' }}>{tag}</span>
                ))}
              </div>
              {cp.isInternal
                ? <span style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#9a8f7f', opacity:.6 }}>Internal System</span>
                : <a href={cp.liveUrl} target="_blank" rel="noreferrer"
                    style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#1a1612', border:'1px solid #c8b89a', padding:'5px 12px', letterSpacing:'.1em', textDecoration:'none', display:'inline-block', transition:'all .2s' }}
                    onMouseEnter={e => { e.currentTarget.style.background='#1a1612'; e.currentTarget.style.color='#f5f0e8'; }}
                    onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#1a1612'; }}
                  >View Live System ↗</a>
              }
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
