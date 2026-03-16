import { useState } from 'react';
import profile from '../data/profile.json';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('https://formspree.io/f/meerrvwe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });
      if (res.ok) {
        setSent(true);
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        alert('Transmission failed. Please try again.');
      }
    } catch (err) {
      alert('Transmission failed. Please check your connection.');
    } finally {
      setSending(false);
    }
  }

  const labelStyle = {
    fontFamily: "'Courier Prime', monospace",
    fontSize: '9px', color: '#9a8f7f',
    letterSpacing: '.18em', textTransform: 'uppercase',
    marginBottom: '.4rem', display: 'flex', alignItems: 'center', gap: '.5rem',
  };
  const inputStyle = {
    width: '100%', background: 'transparent',
    border: 'none', borderBottom: '1px solid #c8b89a',
    padding: '.55rem 0',
    fontFamily: "'Courier Prime', monospace",
    fontSize: '14px', color: '#1a1612',
    outline: 'none', letterSpacing: '.04em',
  };

  return (
    <section id="s-contact" style={{ padding: '6rem 2rem', background: '#f5f0e8', borderTop: '4px solid #1a1612' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto 3rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
          <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '11px', color: '#9a8f7f', letterSpacing: '.18em', paddingTop: '4px' }}>05 —</div>
          <div>
            <div style={{ fontFamily: "'Special Elite', serif", fontSize: 'clamp(26px,4vw,42px)', color: '#1a1612', lineHeight: 1 }}>Dispatch</div>
            <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '12px', color: '#9a8f7f', letterSpacing: '.14em', marginTop: '.4rem' }}>SEND A TRANSMISSION</div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '660px', margin: '0 auto' }}>
        <div style={{ background: '#f5f0e8', border: '1px solid #c8b89a', boxShadow: '4px 8px 30px rgba(30,20,5,.18)', transform: 'rotate(-0.2deg)' }}>

          {/* header */}
          <div style={{ background: '#1a1612', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '11px', color: '#f5f0e8', letterSpacing: '.18em' }}>INCOMING TRANSMISSION FORM</div>
            <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '9px', color: '#c0392b', border: '1px solid #c0392b', padding: '2px 8px', letterSpacing: '.14em' }}>PRIORITY: OPEN</div>
          </div>

          {sent ? (
            <div style={{ padding: '3rem 1.75rem', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Special Elite', serif", fontSize: '28px', color: '#1a1612', marginBottom: '1rem' }}>Transmission Received</div>
              <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '13px', color: '#9a8f7f', letterSpacing: '.1em', lineHeight: 1.75 }}>
                MESSAGE LOGGED · OPERATIVE WILL RESPOND SHORTLY
              </div>
              <button
                onClick={() => setSent(false)}
                style={{ marginTop: '2rem', fontFamily: "'Courier Prime', monospace", fontSize: '11px', letterSpacing: '.18em', padding: '10px 24px', background: '#1a1612', color: '#f5f0e8', border: 'none', cursor: 'pointer', textTransform: 'uppercase' }}
              >Send Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ padding: '1.75rem 1.75rem 1.5rem' }}>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <div>
                    <div style={labelStyle}>Your Name <span style={{ flex:1, height:'1px', background:'#c8b89a' }} /></div>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" required style={inputStyle} />
                  </div>
                  <div>
                    <div style={labelStyle}>Email <span style={{ flex:1, height:'1px', background:'#c8b89a' }} /></div>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required style={inputStyle} />
                  </div>
                </div>

                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={labelStyle}>Subject <span style={{ flex:1, height:'1px', background:'#c8b89a' }} /></div>
                  <input name="subject" value={form.subject} onChange={handleChange} placeholder="Nature of contact..." required style={inputStyle} />
                </div>

                <div>
                  <div style={labelStyle}>Message Body <span style={{ flex:1, height:'1px', background:'#c8b89a' }} /></div>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    placeholder="Transmission content..." required rows={5}
                    style={{ ...inputStyle, border: '1px solid #c8b89a', padding: '.55rem .75rem', marginTop: '.25rem', resize: 'vertical', borderBottom: '1px solid #c8b89a' }}
                  />
                </div>

              </div>

              <div style={{ borderTop: '1px dashed #c8b89a', padding: '1rem 1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    fontFamily: "'Courier Prime', monospace", fontSize: '11px',
                    letterSpacing: '.18em', padding: '10px 24px',
                    background: sending ? '#4a4035' : '#1a1612',
                    color: '#f5f0e8', border: 'none', cursor: sending ? 'not-allowed' : 'pointer',
                    textTransform: 'uppercase', transition: 'background .2s',
                  }}
                  onMouseEnter={e => { if (!sending) e.target.style.background = '#2a2018'; }}
                  onMouseLeave={e => { if (!sending) e.target.style.background = '#1a1612'; }}
                >
                  {sending ? 'TRANSMITTING...' : 'Transmit Message'}
                </button>
                <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: '9px', color: '#9a8f7f', letterSpacing: '.12em' }}>REF: MDD/TRANS/2025</div>
              </div>
            </form>
          )}
        </div>

        {/* socials */}
        <div style={{ display: 'flex', gap: '1.75rem', marginTop: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { label: 'GITHUB',   href: profile.github },
            { label: 'LINKEDIN', href: profile.linkedin },
            { label: 'EMAIL',    href: `mailto:${profile.email}` },
          ].map(({ label, href }) => (
            <a
              key={label} href={href} target="_blank" rel="noreferrer"
              style={{ fontFamily: "'Courier Prime', monospace", fontSize: '11px', color: '#9a8f7f', textDecoration: 'none', letterSpacing: '.1em', transition: 'color .2s' }}
              onMouseEnter={e => e.target.style.color = '#1a1612'}
              onMouseLeave={e => e.target.style.color = '#9a8f7f'}
            >{label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
