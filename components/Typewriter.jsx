import { useEffect, useState } from 'react';
import styles from './Typewriter.module.css';

// Cycles through `words` like a typewriter. Kept in its own component so its rapid
// re-renders never touch the rest of the hero (that bug made redaction clicks fail).
// Screen readers and reduced-motion users get the first word, static.
export default function Typewriter({ words }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let wi = 0;
    let ti = words[0].length;
    let deleting = true;
    let timer;
    function step() {
      const word = words[wi];
      if (deleting) {
        ti -= 1;
        setText(word.slice(0, ti));
        if (ti === 0) {
          deleting = false;
          wi = (wi + 1) % words.length;
          timer = setTimeout(step, 350);
          return;
        }
        timer = setTimeout(step, 35);
      } else {
        const next = words[wi];
        ti += 1;
        setText(next.slice(0, ti));
        if (ti === next.length) {
          deleting = true;
          timer = setTimeout(step, 2400);
          return;
        }
        timer = setTimeout(step, 75);
      }
    }
    timer = setTimeout(step, 2600);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span className={styles.wrap}>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true">
        {text}
        <span className={styles.cursor} />
      </span>
    </span>
  );
}
