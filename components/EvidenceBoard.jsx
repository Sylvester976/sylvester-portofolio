import profile from '../data/profile.json';
import SectionHead from './SectionHead';
import styles from './EvidenceBoard.module.css';

function Card({ label, id, children, wide, variant }) {
  return (
    <article className={`${styles.card} ${wide ? styles.wide : ''}`} data-variant={variant}>
      <span className={styles.clip} aria-hidden="true" />
      <header className={styles.cardHead}>
        <h3>{label}</h3>
        <span aria-hidden="true">{id}</span>
      </header>
      <div className={styles.cardBody}>{children}</div>
    </article>
  );
}

function List({ items }) {
  return <ul className={styles.list}>{items}</ul>;
}

export default function EvidenceBoard() {
  return (
    <section id="s-about" className="section section--manila" aria-labelledby="s-about-title">
      <div className="container container--narrow">
        <SectionHead num="02" id="s-about-title" title="Evidence board" sub="Subject profile and intelligence" />

        <div className={styles.board}>
          <Card label="Background intel" id="EV-001">
            <List items={profile.bio.map((line) => <li key={line}>{line}</li>)} />
          </Card>

          <Card label="Known capabilities" id="EV-002">
            <List
              items={profile.capabilities.map((c) => (
                <li key={c.label}><strong>{c.label}:</strong> {c.value}</li>
              ))}
            />
          </Card>

          <Card label="Field notes" id="EV-003" variant="note">
            <blockquote className={styles.note}>
              <p>&ldquo;{profile.fieldNotes}&rdquo;</p>
            </blockquote>
          </Card>

          <Card label="Credentials" id="EV-004">
            <List
              items={profile.credentials.map((c) => (
                <li key={c.label}><strong>{c.label}:</strong> {c.value}</li>
              ))}
            />
          </Card>

          <Card label="Operational timeline" id="EV-005" wide>
            <ol className={styles.timeline}>
              {profile.timeline.map((t, i) => (
                <li key={t.year} data-current={i === profile.timeline.length - 1 ? '' : undefined}>
                  <span className={styles.year}>{t.year}</span>
                  <span className={styles.event}>{t.event}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </section>
  );
}
