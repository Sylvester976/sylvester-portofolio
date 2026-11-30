import Image from 'next/image';
import { useState } from 'react';
import profile from '../data/profile.json';
import projects from '../data/projects.json';
import Monogram from './Monogram';
import RedactedText from './RedactedText';
import Typewriter from './Typewriter';
import styles from './Hero.module.css';

const inService = projects.filter((p) => p.statusType === 'live' || p.statusType === 'production').length;

export default function Hero({ exp }) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="s-hero" className={`${styles.hero} on-ink`} aria-labelledby="hero-name">
      <div className={styles.grid} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <p className={styles.kicker}>
            Case file {profile.caseFile} · Opened {profile.openedYear} · <span>Active</span>
          </p>
          <h1 id="hero-name" className={styles.name}>{profile.name}</h1>
          <p className={styles.role}>
            {profile.title} <span>· {profile.division}</span>
          </p>
          <p className={styles.lede}>{profile.lede}</p>
          <div className={styles.ctas}>
            <a className="btn btn--paper" href="#s-projects">Open the case files</a>
            <a className="btn btn--ghost-ink" href="#s-contact">Send a dispatch</a>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>On file</dt>
              <dd>{projects.length} systems · {inService} in service</dd>
            </div>
            <div>
              <dt>In practice</dt>
              <dd>{exp.label} years · since {profile.careerStartLabel}</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </div>

        <div className={styles.dossier}>
          <span className={styles.tape} aria-hidden="true">Confidential</span>
          <div className={styles.sheet2} aria-hidden="true" />
          <div className={styles.sheet1} aria-hidden="true" />

          <article className={styles.card} aria-label="Personnel dossier">
            <div className={styles.corner} aria-hidden="true"><span>Top secret</span></div>

            <header className={styles.cardHead}>
              <div>
                <p className={styles.dept}>{profile.department}</p>
                <p className={styles.deptSub}>Personnel dossier · {profile.division}</p>
              </div>
              <Monogram size={34} className={styles.seal} />
            </header>

            <div className={styles.idRow}>
              <div className={styles.photo}>
                <span className={styles.clip} aria-hidden="true" />
                {photoFailed ? (
                  <span className={styles.photoFallback}>Photo<br />subject</span>
                ) : (
                  <Image
                    src="/images/photo.jpg"
                    alt="Portrait of Sylvester Otieno"
                    width={96}
                    height={128}
                    sizes="96px"
                    priority
                    onError={() => setPhotoFailed(true)}
                  />
                )}
              </div>

              <dl className={styles.fields}>
                <div>
                  <dt>Operative name</dt>
                  <dd className={styles.fieldName}>{profile.fullName}</dd>
                </div>
                <div>
                  <dt>Designation</dt>
                  <dd className={styles.fieldRole}><Typewriter words={profile.roles} /></dd>
                </div>
                <div>
                  <dt>Unit</dt>
                  <dd>{profile.division}</dd>
                </div>
                <div>
                  <dt>Years active</dt>
                  <dd>{exp.label} years <small>since {profile.careerStartLabel}</small></dd>
                </div>
              </dl>
            </div>

            <div className={styles.summary}>
              <p className={styles.label}>Summary</p>
              <RedactedText text={profile.summary} className={styles.summaryText} controls />
            </div>

            <footer className={styles.cardFoot}>
              <span>File no. {profile.caseFile} · Opened {profile.openedYear}</span>
              <span className="stamp">{profile.availability}</span>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
