export function Logo({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <path d="M5.5 9.5 L13.5 20.5 L26.5 9.5" stroke="#f5a623" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 15 L9.5 23 M18.5 16.3 L18.5 23" stroke="#0e5c68" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="4" y="9" width="3" height="14" rx="1.5" fill="#0e5c68" />
      <rect x="25" y="9" width="3" height="14" rx="1.5" fill="#0e5c68" />
      <rect x="2" y="23" width="28" height="3" rx="1.5" fill="#0e5c68" />
    </svg>
  );
}
