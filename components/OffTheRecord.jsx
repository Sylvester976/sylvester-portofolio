import profile from '../data/profile.json';
import RedactedText from './RedactedText';
import SectionHead from './SectionHead';
import styles from './OffTheRecord.module.css';

const otr = profile.offTheRecord;

export default function OffTheRecord() {
  return (
    <section id="s-life" className="section section--paper" aria-labelledby="s-life-title">
      <div className="container">
        <SectionHead num="06" id="s-life-title" title="Off the record" sub="Lifestyle · the person behind the file" />

        <div className={styles.layout}>
          <article className={styles.clipping} aria-labelledby="otr-headline">
            <span className={`${styles.tape} ${styles.tapeL}`} aria-hidden="true" />
            <span className={`${styles.tape} ${styles.tapeR}`} aria-hidden="true" />
            <p className={styles.kicker}>Profile · Nairobi</p>
            <h3 id="otr-headline" className={styles.headline}>{otr.headline}</h3>
            <p className={styles.deck}>{otr.deck}</p>
            <div className={styles.story}>
              {otr.story.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
            </div>
            <blockquote className={styles.quote}>
              <p>{otr.quote}</p>
            </blockquote>
          </article>

          <aside className={styles.log} aria-labelledby="otr-log">
            <header className={styles.logHead}>
              <h3 id="otr-log">Surveillance log</h3>
              <span aria-hidden="true">A typical day</span>
            </header>
            <ol>
              {otr.log.map((l) => (
                <li key={l.time}>
                  <span className={styles.time}>{l.time}</span>
                  <span>{l.entry}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <dl className={styles.facts}>
          {otr.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd><RedactedText as="span" text={f.value} /></dd>
            </div>
          ))}
        </dl>

        <div className={styles.interests}>
          <p className={styles.interestsLabel}>Known interests</p>
          <ul>
            {otr.interests.map((i, n) => (
              <li key={i} style={{ '--rot': `${n % 2 ? 1.5 : -1.5}deg` }}>{i}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
