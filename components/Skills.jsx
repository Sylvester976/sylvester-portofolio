import skills from '../data/skills.json';

export default function Skills() {
  return (
    <section id="s-skills" style={{ padding: '6rem 2rem', background: '#ede5d0', borderTop: '4px solid #1a1612' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '11px', color: '#9a8f7f', letterSpacing: '.18em', paddingTop: '4px' }}>04 —</div>
          <div>
            <div style={{ fontFamily: "'Special Elite', serif", fontSize: 'clamp(26px,4vw,42px)', color: '#1a1612', lineHeight: 1 }}>Inventory</div>
            <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '12px', color: '#9a8f7f', letterSpacing: '.14em', marginTop: '.4rem' }}>KNOWN TOOLS & EQUIPMENT</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', justifyContent: 'center' }}>
          {skills.map((s, i) => {
            const isLearning = s.label === 'Learning';
            return (
              <div
                key={i}
                style={{
                  display: 'flex', alignItems: 'stretch',
                  transform: `rotate(${s.rot})`,
                  opacity: isLearning ? 0.8 : 1,
                }}
              >
                {/* hole */}
                <div style={{
                  width: '32px',
                  background: isLearning ? '#e8e0d0' : '#ede5d0',
                  border: `1px solid ${isLearning ? '#b8a888' : '#c8b89a'}`,
                  borderRight: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, position: 'relative',
                }}>
                  <div style={{
                    width: '10px', height: '10px', borderRadius: '50%',
                    background: isLearning ? '#e8e0d0' : '#ede5d0',
                    border: `1.5px solid ${isLearning ? '#b8a888' : '#c9b99a'}`,
                  }} />
                </div>
                {/* body */}
                <div style={{
                  background: isLearning ? '#f0ece2' : '#f5f0e8',
                  border: `1px solid ${isLearning ? '#b8a888' : '#c8b89a'}`,
                  borderStyle: isLearning ? 'dashed' : 'solid',
                  padding: '.55rem 1rem', minWidth: '110px',
                }}>
                  <div style={{
                    fontFamily: "'Courier Prime', monospace", fontSize: '8px',
                    color: isLearning ? '#c0392b' : '#9a8f7f',
                    letterSpacing: '.16em', marginBottom: '2px', textTransform: 'uppercase',
                  }}>{s.label}</div>
                  <div style={{ fontFamily: "'Special Elite', serif", fontSize: '15px', color: '#1a1612' }}>{s.skill}</div>
                  <div style={{
                    fontFamily: "'Courier Prime', monospace", fontSize: '8px',
                    color: isLearning ? '#c0392b' : '#9a8f7f',
                    letterSpacing: '.1em', marginTop: '2px',
                  }}>{s.level}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* legend */}
        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '24px', height: '14px', background: '#f5f0e8', border: '1px solid #c8b89a' }} />
            <span style={{ fontFamily: "'Courier Prime', monospace", fontSize: '10px', color: '#9a8f7f', letterSpacing: '.1em' }}>ACTIVE SKILLS</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '24px', height: '14px', background: '#f0ece2', border: '1px dashed #b8a888' }} />
            <span style={{ fontFamily: "'Courier Prime', monospace", fontSize: '10px', color: '#9a8f7f', letterSpacing: '.1em' }}>CURRENTLY LEARNING</span>
          </div>
        </div>

      </div>
    </section>
  );
}
