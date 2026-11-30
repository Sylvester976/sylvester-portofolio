import { useMemo, useState } from 'react';
import { parseRedactions } from '../lib/redaction';
import styles from './RedactedText.module.css';

// One redaction bar. A span (not a <button>) so a long phrase can wrap across lines like
// real marker; role, tabIndex and the key handler give it full button behaviour.
function Bar({ revealed, onToggle, children }) {
  function onKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  }
  return (
    <span
      role="button"
      tabIndex={0}
      aria-pressed={revealed}
      className={styles.bar}
      data-revealed={revealed ? '' : undefined}
      onClick={onToggle}
      onKeyDown={onKeyDown}
    >
      {!revealed && <span className="sr-only">Redacted: </span>}
      {children}
    </span>
  );
}

// Text with [[redacted]] phrases. With `controls`, adds "Declassify all", a live count and a
// stamp once everything is revealed.
export default function RedactedText({ text, as: Tag = 'p', className, controls = false, tone = 'paper' }) {
  const segments = useMemo(() => parseRedactions(text), [text]);
  const total = segments.filter((s) => s.redacted).length;
  const [revealed, setRevealed] = useState(() => new Set());
  const allRevealed = total > 0 && revealed.size === total;

  function toggle(i) {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  function toggleAll() {
    setRevealed(allRevealed ? new Set() : new Set(segments.flatMap((s, i) => (s.redacted ? [i] : []))));
  }

  const body = (
    <Tag className={className}>
      {segments.map((s, i) =>
        s.redacted ? (
          <Bar key={i} revealed={revealed.has(i)} onToggle={() => toggle(i)}>
            {s.text}
          </Bar>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </Tag>
  );

  if (!controls) return body;

  return (
    <div className={styles.wrap} data-tone={tone}>
      {body}
      {allRevealed && (
        <span className={styles.stamp} aria-hidden="true">
          Declassified
        </span>
      )}
      <div className={styles.controls}>
        <button type="button" className={styles.toggleAll} onClick={toggleAll}>
          {allRevealed ? 'Redact again' : 'Declassify all'}
        </button>
        <span className={styles.count} role="status" aria-live="polite">
          {allRevealed
            ? 'File declassified'
            : revealed.size === 0
              ? `${total} passages redacted · tap a bar to reveal`
              : `${revealed.size} of ${total} declassified`}
        </span>
      </div>
    </div>
  );
}
