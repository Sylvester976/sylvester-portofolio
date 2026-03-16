import skills from '../data/skills.json';

export default function Skills() {
  return (
    <section id="s-skills" style={{ padding:'5rem 1.25rem', background:'#ede5d0', borderTop:'4px solid #1a1612' }}>
      <div style={{ maxWidth:'1000px', margin:'0 auto' }}>

        <div style={{ display:'flex', alignItems:'flex-start', gap:'1rem', marginBottom:'2.5rem' }}>
          <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#9a8f7f', letterSpacing:'.18em', paddingTop:'4px', flexShrink:0 }}>04 —</div>
          <div>
            <div style={{ fontFamily:"'Special Elite',serif", fontSize:'clamp(24px,5vw,42px)', color:'#1a1612', lineHeight:1 }}>Inventory</div>
            <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#9a8f7f', letterSpacing:'.12em', marginTop:'.4rem' }}>KNOWN TOOLS & EQUIPMENT</div>
          </div>
        </div>

        <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', justifyContent:'center' }}>
          {skills.map((s, i) => {
            const isLearning = s.label === 'Learning';
            return (
              <div key={i} style={{ display:'flex', alignItems:'stretch', transform:`rotate(${s.rot})`, opacity: isLearning ? 0.85 : 1 }}>
                <div style={{ width:'28px', background: isLearning ? '#e8e0d0' : '#ede5d0', border:`1px solid ${isLearning ? '#b8a888' : '#c8b89a'}`, borderRight:'none', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, position:'relative' }}>
                  <div style={{ width:'9px', height:'9px', borderRadius:'50%', background: isLearning ? '#e8e0d0' : '#ede5d0', border:`1.5px solid ${isLearning ? '#b8a888' : '#c9b99a'}` }} />
                </div>
                <div style={{ background: isLearning ? '#f0ece2' : '#f5f0e8', border:`1px ${isLearning ? 'dashed' : 'solid'} ${isLearning ? '#b8a888' : '#c8b89a'}`, padding:'.5rem .85rem', minWidth:'100px' }}>
                  <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'8px', color: isLearning ? '#c0392b' : '#9a8f7f', letterSpacing:'.14em', marginBottom:'2px', textTransform:'uppercase' }}>{s.label}</div>
                  <div style={{ fontFamily:"'Special Elite',serif", fontSize:'14px', color:'#1a1612' }}>{s.skill}</div>
                  <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'8px', color: isLearning ? '#c0392b' : '#9a8f7f', letterSpacing:'.08em', marginTop:'2px' }}>{s.level}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* legend */}
        <div style={{ marginTop:'2rem', display:'flex', gap:'1.5rem', justifyContent:'center', flexWrap:'wrap' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'7px' }}>
            <div style={{ width:'22px', height:'13px', background:'#f5f0e8', border:'1px solid #c8b89a' }} />
            <span style={{ fontFamily:"'Courier Prime',monospace", fontSize:'10px', color:'#9a8f7f', letterSpacing:'.1em' }}>ACTIVE SKILLS</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'7px' }}>
            <div style={{ width:'22px', height:'13px', background:'#f0ece2', border:'1px dashed #b8a888' }} />
            <span style={{ fontFamily:"'Courier Prime',monospace", fontSize:'10px', color:'#9a8f7f', letterSpacing:'.1em' }}>CURRENTLY LEARNING</span>
          </div>
        </div>

      </div>
    </section>
  );
}
