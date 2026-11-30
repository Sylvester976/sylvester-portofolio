// The "SO" mark. Same geometry as public/logo.svg (the favicon source).
export default function Monogram({ size = 32, title, className }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill="var(--ink)" />
      <g fill="none" stroke="var(--paper)" strokeWidth="6">
        <path d="M26.6 19.3C25 16.7 22.3 15.5 19.2 15.5C14.6 15.5 11.6 18.1 11.6 21.6C11.6 25.2 14.6 26.4 19 27.5C23.6 28.6 26.6 30.1 26.6 33.7C26.6 37.3 23.4 39.5 19 39.5C15.6 39.5 12.6 38.1 11 35.5" />
        <ellipse cx="44" cy="27.5" rx="9" ry="12" />
      </g>
      <rect x="8" y="47.5" width="48" height="4.5" fill="var(--red)" />
    </svg>
  );
}
