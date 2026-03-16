import profile from '../data/profile.json';

function Card({ label, id, children, wide, noteCard }) {
  return (
    <div style={{
      background: '#f5f0e8', border: '1px solid #c8b89a',
      position: 'relative', boxShadow: '2px 4px 18px rgba(30,20,5,.18)',
      gridColumn: wide ? '1 / -1' : undefined,
    }}>
      <div style={{ position: 'absolute', top: '-10px', left: '28px', width: '20px', height: '28px', border: '2px solid #c9b99a', borderBottom: 'none', borderRadius: '6px 6px 0 0' }} />
      <div style={{ background: '#1a1612', padding: '.65rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '9px', color: 'rgba(245,240,232,.5)', letterSpacing: '.18em' }}>{label}</div>
        <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '9px', color: 'rgba(245,240,232,.3)', letterSpacing: '.1em' }}>{id}</div>
      </div>
      <div style={{ padding: '1.25rem 1.1rem 1.1rem', ...(noteCard ? { background: 'rgba(255,220,60,.08)', borderLeft: '3px solid rgba(255,200,0,.4)' } : {}) }}>
        {children}
      </div>
    </div>
  );
}

function Item({ children }) {
  return (
    <div style={{ display: 'flex', gap: '.75rem', marginBottom: '.85rem', alignItems: 'flex-start' }}>
      <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#9a8f7f', flexShrink: 0, marginTop: '6px' }} />
      <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '12.5px', color: '#4a4035', lineHeight: 1.65 }}>{children}</div>
    </div>
  );
}

export default function EvidenceBoard() {
  return (
    <section id="s-about" style={{ padding: '6rem 2rem', background: '#ede5d0', borderTop: '4px solid #1a1612' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '11px', color: '#9a8f7f', letterSpacing: '.18em', paddingTop: '4px' }}>02 —</div>
          <div>
            <div style={{ fontFamily: "'Special Elite', serif", fontSize: 'clamp(26px,4vw,42px)', color: '#1a1612', lineHeight: 1 }}>Evidence Board</div>
            <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '12px', color: '#9a8f7f', letterSpacing: '.14em', marginTop: '.4rem' }}>SUBJECT PROFILE & INTELLIGENCE</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.75rem', alignItems: 'start' }}>

          <Card label="BACKGROUND INTEL" id="EV-001">
            {profile.bio.map((line, i) => <Item key={i}>{line}</Item>)}
          </Card>

          <Card label="KNOWN CAPABILITIES" id="EV-002">
            {profile.capabilities.map((c, i) => (
              <Item key={i}><strong>{c.label}:</strong> {c.value}</Item>
            ))}
          </Card>

          <Card label="FIELD NOTES" id="EV-003" noteCard>
            <div style={{ fontFamily: "'Special Elite', serif", fontSize: '14px', color: '#4a4035', lineHeight: 1.8 }}>
              &ldquo;{profile.fieldNotes}&rdquo;
            </div>
          </Card>

          <Card label="OPERATIONAL TIMELINE" id="EV-004" wide>
            <div style={{ display: 'flex', overflowX: 'auto', padding: '.5rem 0' }}>
              {profile.timeline.map((t, i) => (
                <div key={i} style={{ flex: 1, minWidth: '130px', padding: '0 1rem', position: 'relative' }}>
                  {i < profile.timeline.length - 1 && (
                    <span style={{ position: 'absolute', right: '-8px', top: '14px', fontFamily: "'Courier Prime', monospace", fontSize: '14px', color: '#9a8f7f' }}>→</span>
                  )}
                  <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '11px', color: '#c0392b', letterSpacing: '.1em', marginBottom: '.3rem' }}>{t.year}</div>
                  <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '11.5px', color: i === profile.timeline.length - 1 ? '#c0392b' : '#4a4035', lineHeight: 1.5 }}>
                    {t.event.split('\n').map((line, j) => <span key={j} style={{ display: 'block' }}>{line}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </Card>

        </div>
      </div>
    </section>
  );
}
