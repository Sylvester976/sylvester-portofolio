import profile from '../data/profile.json';
import Monogram from './Monogram';
import styles from './Footer.module.css';

export default function Footer({ year }) {
  return (
    <footer className={`${styles.footer} on-ink`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.id}>
          <Monogram size={36} />
          <p>
            <span className={styles.name}>{profile.fullName}</span>
            <span className={styles.meta}>{profile.title} · {profile.location}</span>
          </p>
        </div>
        <ul className={styles.links}>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href="#s-contact">Contact</a></li>
        </ul>
        <p className={styles.file}>File #{profile.caseFile} · {year} · No trackers on this site</p>
      </div>
    </footer>
  );
}
