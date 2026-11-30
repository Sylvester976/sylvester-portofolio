import profile from '../data/profile.json';
import Monogram from './Monogram';
import SectionHead from './SectionHead';
import styles from './Engagements.module.css';

const { engagements } = profile;
const domain = profile.website.replace(/^https?:\/\//, '').replace(/\/$/, '');

export default function Engagements() {
  return (
    <section id="s-business" className="section section--ink on-ink" aria-labelledby="s-business-title">
      <div className="container">
        <SectionHead num="05" id="s-business-title" title="Engagements" sub="Business dealings · where I can help" />

        <p className={styles.lede}>{engagements.lede}</p>

        <div className={styles.layout}>
          <ol className={styles.ledger}>
            {engagements.areas.map((a, i) => (
              <li key={a.title} className={styles.row}>
                <span className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className={styles.title}>{a.title}</h3>
                  <p className={styles.body}>{a.body}</p>
                  <p className={styles.deliverables}>{a.deliverables}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside className={styles.side} aria-label="Calling card">
            <div className={styles.card}>
              <div className={styles.cardTop}>
                <Monogram size={44} />
                <span className={styles.cardRef}>Ref. {profile.caseFile}</span>
              </div>
              <p className={styles.cardName}>{profile.fullName}</p>
              <p className={styles.cardTitle}>{profile.title}</p>
              <p className={styles.cardUnit}>{profile.division}<br />{profile.department}</p>
              <ul className={styles.cardLinks}>
                <li><a href={profile.website}>{domain}</a></li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/sylvester-otieno<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    github.com/Sylvester976<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.openTo}>
              <p className={styles.openLabel}>Open to</p>
              <ul>
                {engagements.openTo.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </div>

            <div className={styles.ctas}>
              <a className="btn btn--paper" href="#s-contact">Start a conversation</a>
              <a className="btn btn--ghost-ink" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                Connect on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </aside>
        </div>

        <div className={styles.process}>
          <h3 className={styles.processTitle}>How an engagement runs</h3>
          <ol className={styles.steps}>
            {engagements.process.map((p, i) => (
              <li key={p.step}>
                <span className={styles.stepNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.stepName}>{p.step}</span>
                <span className={styles.stepBody}>{p.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
