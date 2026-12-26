export function LogoMark() {
  return (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true">
      <line x1="1" y1="2" x2="9" y2="9" />
      <line x1="17" y1="4" x2="9" y2="9" />
      <line x1="3" y1="17" x2="9" y2="9" />
      <circle cx="9" cy="9" r="2.4" fill="var(--signal)" stroke="none" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M1 7h12M8 2l5 5-5 5" />
    </svg>
  );
}
