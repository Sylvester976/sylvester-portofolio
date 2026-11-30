import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './FolderModal.module.css';

// A case file opened as a native modal <dialog>: the browser traps focus, makes the page
// behind inert, and handles Escape. Closing plays the fold-away animation, then closes.
export default function FolderModal({ project, onDismiss }) {
  const ref = useRef(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (project && dialog && !dialog.open) dialog.showModal();
  }, [project]);

  const finish = useCallback(() => {
    if (ref.current?.open) ref.current.close();
  }, []);

  const requestClose = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
    else setClosing(true);
  }, [finish]);

  // If the animation never reports its end (background tab, interrupted), close anyway.
  useEffect(() => {
    if (!closing) return undefined;
    const t = setTimeout(finish, 450);
    return () => clearTimeout(t);
  }, [closing, finish]);

  const num = project?.caseNumber.split('-')[1];

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="folder-title"
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClose={() => {
        setClosing(false);
        onDismiss();
      }}
      onClick={(e) => {
        if (e.target === ref.current) requestClose();
      }}
    >
      {project && (
        <div
          className={styles.card}
          data-closing={closing ? '' : undefined}
          style={{ '--accent': project.color }}
          onAnimationEnd={(e) => {
            if (closing && e.target === e.currentTarget) finish();
          }}
        >
          <div className={styles.flap}>
            <span className={styles.tab}>{project.caseNumber}</span>
            <p className={styles.op}>{project.operation} · {project.status}</p>
            <button type="button" className={styles.close} onClick={requestClose}>
              Close file <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className={styles.stripe} />

          <div className={styles.head}>
            <p className={styles.meta}>{project.year} · {project.client}</p>
            <h2 id="folder-title" className={styles.title}>{project.title}</h2>
            <p className={styles.desc}>{project.shortDesc}</p>
          </div>

          <div className={styles.docs}>
            <section className={styles.doc} aria-labelledby="doc-brief">
              <header className={styles.docHead}>
                <h3 id="doc-brief">Operation brief</h3>
                <span>DOC-{num}-A</span>
              </header>
              <dl className={styles.dl}>
                {project.brief.map((b) => (
                  <div key={b.label}><dt>{b.label}</dt><dd>{b.value}</dd></div>
                ))}
              </dl>
              <dl className={styles.stats}>
                {project.stats.map((s) => (
                  <div key={s.label}><dt>{s.label}</dt><dd>{s.num}</dd></div>
                ))}
              </dl>
            </section>

            <section className={styles.doc} aria-labelledby="doc-tech">
              <header className={styles.docHead}>
                <h3 id="doc-tech">Technical dossier</h3>
                <span>DOC-{num}-B</span>
              </header>
              <dl className={styles.dl}>
                {project.technical.map((t) => (
                  <div key={t.label}><dt>{t.label}</dt><dd>{t.value}</dd></div>
                ))}
              </dl>
            </section>
          </div>

          <footer className={styles.foot}>
            <ul className={styles.tags} aria-label="Technologies">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            {project.liveUrl ? (
              <a className="btn btn--ghost" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                View live system <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <p className={styles.internal}>
                <span className={styles.exhibit}>{project.exhibit}</span> {project.internalNote}
              </p>
            )}
          </footer>
        </div>
      )}
    </dialog>
  );
}
