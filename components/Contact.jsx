import { useEffect, useId, useRef, useState } from 'react';
import profile from '../data/profile.json';
import { CONTACT_ENDPOINT } from '../lib/site';
import SectionHead from './SectionHead';
import styles from './Contact.module.css';

const TOPICS = ['Collaboration', 'Speaking or panel', 'Mentorship', 'Recruitment', 'Something else'];
const EMPTY = { name: '', email: '', topic: TOPICS[0], subject: '', message: '' };
const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!form.email.trim()) errors.email = 'Enter your email address so I can reply.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (!form.subject.trim()) errors.subject = 'Add a short subject.';
  if (form.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.';
  return errors;
}

export default function Contact() {
  const uid = useId();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const formRef = useRef(null);
  const sentRef = useRef(null);

  // The form is replaced by the confirmation, so move focus there (UX.md UX-21).
  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus();
  }, [status]);

  const field = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: form[name],
    maxLength: LIMITS[name],
    onChange: (e) => setForm((prev) => ({ ...prev, [name]: e.target.value })),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${uid}-${name}-err` : undefined,
  });

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    // Honeypot: real people never see or fill this field.
    if (new FormData(e.currentTarget).get('_gotcha')) return;

    setStatus('sending');
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.topic,
          subject: form.subject.trim(),
          message: form.message.trim(),
          _subject: `[Portfolio · ${form.topic}] ${form.subject.trim()}`,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('failed');
    }
  }

  const err = (name) =>
    errors[name] && (
      <p id={`${uid}-${name}-err`} className={styles.error}>{errors[name]}</p>
    );

  return (
    <section id="s-contact" className="section section--manila" aria-labelledby="s-contact-title">
      <div className="container container--narrow">
        <SectionHead num="07" id="s-contact-title" title="Dispatch" sub="Send a transmission" />
      </div>

      <div className={styles.wrap}>
        <div className={styles.sheet}>
          <div className={styles.sheetHead}>
            <p>Incoming transmission form</p>
            <span>Priority: open</span>
          </div>

          {status === 'sent' ? (
            <div className={styles.sent} role="status">
              <p className={styles.sentTitle} ref={sentRef} tabIndex={-1}>Transmission received</p>
              <p className={styles.sentBody}>Message logged. I will reply by email.</p>
              <button type="button" className="btn btn--ink" onClick={() => setStatus('idle')}>
                Send another
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className={styles.fields}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor={`${uid}-name`}>Your name</label>
                    <input {...field('name')} autoComplete="name" />
                    {err('name')}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor={`${uid}-email`}>Email</label>
                    <input {...field('email')} type="email" autoComplete="email" inputMode="email" spellCheck={false} />
                    {err('email')}
                  </div>
                </div>

                <fieldset className={styles.topics}>
                  <legend>Nature of contact</legend>
                  <div>
                    {TOPICS.map((t) => (
                      <label key={t} className={styles.chip}>
                        <input
                          type="radio"
                          name="topic"
                          value={t}
                          checked={form.topic === t}
                          onChange={() => setForm((prev) => ({ ...prev, topic: t }))}
                        />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className={styles.field}>
                  <label htmlFor={`${uid}-subject`}>Subject</label>
                  <input {...field('subject')} />
                  {err('subject')}
                </div>

                <div className={styles.field}>
                  <label htmlFor={`${uid}-message`}>Message</label>
                  <textarea {...field('message')} rows={6} />
                  {err('message')}
                </div>

                <div className={styles.honeypot} aria-hidden="true">
                  <label htmlFor={`${uid}-gotcha`}>Leave this empty</label>
                  <input id={`${uid}-gotcha`} name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>
              </div>

              <div className={styles.sheetFoot}>
                <button type="submit" className="btn btn--ink" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Transmitting…' : 'Transmit message'}
                </button>
                <p className={styles.note} role="status" aria-live="polite">
                  {status === 'failed'
                    ? 'Transmission failed. Your message is still here: check your connection and try again.'
                    : 'Delivered to my inbox through Formspree. No newsletter, no tracking.'}
                </p>
              </div>
            </form>
          )}
        </div>

        <ul className={styles.socials}>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href={`mailto:${profile.email}`}>Email</a></li>
        </ul>
      </div>
    </section>
  );
}
