import { useRef, useState } from 'react';
import projects from '../data/projects.json';
import FolderModal from './FolderModal';
import SectionHead from './SectionHead';
import styles from './CaseFiles.module.css';

function Folder({ project, onOpen }) {
  return (
    <article className={styles.folder} style={{ '--accent': project.color }}>
      <div className={styles.flap}>
        <span className={styles.tab}>{project.caseNumber}</span>
        <span className={styles.op}>{project.operation}</span>
      </div>
      <div className={styles.stripe} />
      <span className={styles.clip} aria-hidden="true" />

      <div className={styles.body}>
        <p className={styles.period}>{project.year} · {project.client}</p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.shortDesc}</p>
        <ul className={styles.tags} aria-label="Technologies">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className={styles.foot}>
          <span className={styles.status} data-type={project.statusType}>{project.status}</span>
          <button
            type="button"
            className={styles.open}
            aria-haspopup="dialog"
            onClick={(e) => onOpen(project, e.currentTarget)}
          >
            Open file<span className="sr-only">: {project.title}</span> <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function CaseFiles() {
  const [active, setActive] = useState(null);
  const opener = useRef(null);

  function open(project, button) {
    opener.current = button;
    setActive(project);
  }

  function dismiss() {
    setActive(null);
    opener.current?.focus();
  }

  return (
    <section id="s-projects" className="section section--paper" aria-labelledby="s-projects-title">
      <div className="container">
        <SectionHead
          num="03"
          id="s-projects-title"
          title="Case files"
          sub="Open a folder · government and enterprise systems"
        />
        <div className={styles.grid}>
          {projects.map((p) => <Folder key={p.id} project={p} onOpen={open} />)}
        </div>
      </div>
      <FolderModal project={active} onDismiss={dismiss} />
    </section>
  );
}
