import { useEffect, useRef, useState } from 'react';
import profile from '../data/profile.json';

export default function Hero() {
  const [nameReady, setNameReady] = useState(false);
  const [roleText, setRoleText] = useState('');
  const [redacted, setRedacted] = useState({ a: false, b: false, c: false });
  const alive = useRef(true);

  useEffect(() => {
    const t = setTimeout(() => setNameReady(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    alive.current = true;
    const roles = profile.roles;
    let ri = 0, ti = 0, deleting = false;
    let timer;

    function step() {
      if (!alive.current) return;
      const cur = roles[ri];
      if (!deleting && ti <= cur.length) {
        setRoleText(cur.slice(0, ti));
        ti++;
        timer = setTimeout(step, 80);
      } else if (!deleting) {
        deleting = true;
        timer = setTimeout(step, 2200);
      } else if (deleting && ti >= 0) {
        setRoleText(cur.slice(0, ti));
        ti--;
        timer = setTimeout(step, 40);
      } else {
        deleting = false;
        ri = (ri + 1) % roles.length;
        ti = 0;
        timer = setTimeout(step, 400);
      }
    }

    timer = setTimeout(step, 1500);
    return () => { alive.current = false; clearTimeout(timer); };
  }, []);

  const fl = { fontFamily:"'Courier Prime',monospace", fontSize:'9px', letterSpacing:'.18em', color:'#9a8f7f', textTransform:'uppercase', marginBottom:'4px' };
  const fv = { fontFamily:"'Special Elite',serif", fontSize:'16px', color:'#1a1612', lineHeight:1.3 };

  function Redact({ k, children }) {
    const on = redacted[k];
    return (
      <span onClick={() => setRedacted(p => ({ ...p, [k]: !p[k] }))} style={{
        display:'inline-block',
        background: on ? 'rgba(192,57,43,.15)' : '#1a1612',
        color: on ? '#c0392b' : 'transparent',
        padding:'0 4px', cursor:'pointer',
        transition:'background .3s, color .3s',
        borderRadius:'1px', userSelect:'none',
      }}>{children}</span>
    );
  }

  return (
    <section id="s-hero" style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'5rem 2rem 4rem', background:'#1a1612', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', backgroundImage:'linear-gradient(rgba(245,240,232,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(245,240,232,.03) 1px,transparent 1px)', backgroundSize:'48px 48px' }} />

      <div style={{ position:'relative', zIndex:1 }}>
        {/* tape */}
        <div style={{ position:'absolute', top:'-14px', left:'50%', transform:'translateX(-50%) rotate(-1deg)', background:'rgba(255,235,150,.6)', height:'22px', width:'100px', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Courier Prime',monospace", fontSize:'8px', color:'rgba(0,0,0,.4)', letterSpacing:'.1em', zIndex:10 }}>CONFIDENTIAL</div>

        {/* stacked papers */}
        <div style={{ position:'absolute', top:'14px', left:'-10px', width:'100%', height:'100%', background:'#ede5d0', border:'1px solid #c8b89a', zIndex:-1, transform:'rotate(-2deg)' }} />
        <div style={{ position:'absolute', top:'8px', left:'-5px', width:'100%', height:'100%', background:'#ece8df', border:'1px solid #c8b89a', zIndex:-2, transform:'rotate(-1deg)' }} />

        {/* main card */}
        <div style={{ width:'min(560px,92vw)', background:'#f5f0e8', border:'1px solid #c8b89a', boxShadow:'0 40px 120px rgba(0,0,0,.6)', position:'relative', padding:'2.5rem 2.5rem 2rem', transform:'rotate(-0.4deg)' }}>

          {/* red corner */}
          <div style={{ position:'absolute', top:0, right:0, width:0, height:0, borderStyle:'solid', borderWidth:'0 72px 72px 0', borderColor:'transparent #c0392b transparent transparent' }} />
          <div style={{ position:'absolute', top:'10px', right:'4px', fontFamily:"'Courier Prime',monospace", fontSize:'8px', color:'#f5f0e8', letterSpacing:'.08em', transform:'rotate(45deg)', pointerEvents:'none' }}>TOP SECRET</div>

          {/* dept */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', borderBottom:'2px solid #1a1612', paddingBottom:'.75rem', marginBottom:'1.25rem' }}>
            <div>
              <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'10px', letterSpacing:'.18em', color:'#4a4035', textTransform:'uppercase' }}>State Dept. of ICT &amp; Digital Economy</div>
              <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#9a8f7f', letterSpacing:'.1em', marginTop:'2px' }}>FIELD OPERATIVE DOSSIER — SOFTWARE DIVISION</div>
            </div>
            <div style={{ width:'34px', height:'34px', border:'2px solid #1a1612', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Courier Prime',monospace", fontSize:'8px', color:'#4a4035', textAlign:'center', lineHeight:1.2 }}>ICT<br/>DIV</div>
          </div>

          {/* photo + fields */}
          <div style={{ display:'flex', gap:'1.25rem', marginBottom:'1.25rem', alignItems:'flex-start' }}>

            {/* ── PASSPORT PHOTO ── */}
            <div style={{ width:'86px', height:'106px', border:'1px solid #c8b89a', flexShrink:0, position:'relative', overflow:'hidden', background:'#ede5d0' }}>
              {/* paperclip on top */}
              <div style={{ position:'absolute', top:'-6px', left:'50%', transform:'translateX(-50%)', width:'22px', height:'10px', background:'#aaa', borderRadius:'2px 2px 0 0', borderBottom:'2px solid #888', zIndex:2 }} />
              <img
                src="/images/photo.jpg"
                alt="Sylvester Otieno"
                style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top', display:'block' }}
                onError={e => {
                  // fallback if photo not found
                  e.target.style.display = 'none';
                  e.target.parentNode.innerHTML += '<span style="font-family:Courier Prime,monospace;font-size:9px;color:#c9b99a;text-align:center;letter-spacing:.1em;line-height:1.6;display:flex;align-items:center;justify-content:center;height:100%">PHOTO<br/>SUBJECT</span>';
                }}
              />
            </div>

            {/* fields */}
            <div style={{ flex:1, minWidth:0 }}>
              {/* OPERATIVE NAME */}
              <div style={{ marginBottom:'.75rem' }}>
                <div style={fl}>Operative Name</div>
                <div style={{ fontFamily:"'Special Elite',serif", fontSize:'20px', color:'#1a1612', lineHeight:1.2, minHeight:'28px', opacity: nameReady ? 1 : 0, transition:'opacity .4s' }}>
                  {profile.name}
                </div>
              </div>

              {/* DESIGNATION */}
              <div style={{ marginBottom:'.75rem' }}>
                <div style={fl}>Designation</div>
                <div style={{ ...fv, minHeight:'22px' }}>
                  {roleText}
                  <span style={{ display:'inline-block', width:'2px', height:'16px', background:'#1a1612', marginLeft:'2px', verticalAlign:'middle', animation:'cursorblink .7s step-end infinite' }} />
                </div>
              </div>

              <div style={{ marginBottom:'.75rem' }}>
                <div style={fl}>Location</div>
                <div style={fv}>{profile.location}</div>
              </div>
              <div style={{ marginBottom:'.75rem' }}>
                <div style={fl}>Years Active</div>
                <div style={fv}>{profile.yearsActive} Years</div>
              </div>
              <div style={{ display:'inline-block', fontFamily:"'Special Elite',serif", fontSize:'12px', color:'#c0392b', border:'2px solid #c0392b', padding:'3px 10px', letterSpacing:'.18em', transform:'rotate(-2.5deg)', marginTop:'.5rem' }}>AVAILABLE</div>
            </div>
          </div>

          {/* summary */}
          <div style={{ padding:'1rem 0', borderTop:'1px solid #c8b89a', borderBottom:'1px solid #c8b89a', marginBottom:'1rem' }}>
            <div style={{ ...fl, marginBottom:'.5rem' }}>Summary</div>
            <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'12px', color:'#4a4035', lineHeight:1.75 }}>
              Subject builds <Redact k="a">secure government platforms</Redact> used by thousands of Kenyans. Specialises in <Redact k="b">backend systems and APIs</Redact> for public sector digital transformation. Considered <Redact k="c">reliable, meticulous, delivery-focused</Redact> — approach with challenging problems.
            </div>
            <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', color:'#9a8f7f', marginTop:'.5rem', letterSpacing:'.1em' }}>▲ CLICK REDACTED BARS TO REVEAL</div>
          </div>

          {/* footer */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'11px', color:'#9a8f7f', letterSpacing:'.1em' }}>FILE NO. {profile.caseFile} · OPENED {profile.openedYear}</div>
            <div style={{ fontFamily:"'Courier Prime',monospace", fontSize:'9px', padding:'3px 8px', border:'1px solid #c0392b', color:'#c0392b', letterSpacing:'.14em' }}>ACTIVE</div>
          </div>
        </div>
      </div>
    </section>
  );
}
