import groups from '../data/skills.json';
import SectionHead from './SectionHead';
import styles from './Skills.module.css';

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function Skills() {
  return (
    <section id="s-skills" className="section section--manila" aria-labelledby="s-skills-title">
      <div className="container container--narrow">
        <SectionHead num="04" id="s-skills-title" title="Inventory" sub="Known tools and equipment" />

        <div className={styles.groups}>
          {groups.map((g) => (
            <section key={g.group} className={styles.group} aria-labelledby={`grp-${slug(g.group)}`}>
              <header className={styles.groupHead}>
                <h3 id={`grp-${slug(g.group)}`}>{g.group}</h3>
                <p>{g.note}</p>
              </header>
              <ul className={styles.tags} data-learning={g.learning ? '' : undefined}>
                {g.items.map((s) => (
                  <li key={s.skill} className={styles.tag} style={{ '--rot': s.rot }}>
                    <span className={styles.eyelet} aria-hidden="true" />
                    <span className={styles.label}>
                      <span className={styles.kind}>{s.label}</span>
                      <span className={styles.skill}>{s.skill}</span>
                      <span className={styles.level}>{s.level}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
