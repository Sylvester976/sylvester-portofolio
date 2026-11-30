// "03 — Case files" header used by every section. `id` labels the section (aria-labelledby).
export default function SectionHead({ num, id, title, sub }) {
  return (
    <div className="section-head">
      <span className="section-head__num" aria-hidden="true">{num} —</span>
      <div>
        <h2 id={id} className="section-head__title">{title}</h2>
        {sub && <p className="section-head__sub">{sub}</p>}
      </div>
    </div>
  );
}
