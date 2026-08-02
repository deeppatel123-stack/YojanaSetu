export function Logo({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="7.5" fill="#0e5c68" />
      <rect x="8.5" y="8" width="3" height="13" rx="1.5" fill="#ffffff" />
      <rect x="20.5" y="8" width="3" height="13" rx="1.5" fill="#ffffff" />
      <path d="M10 8 Q16 13.5 22 8" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <rect x="7.5" y="20.5" width="17" height="2.5" rx="1.25" fill="#ffffff" />
      <path d="M11.8 16l2.6 2.6 4.8-4.8" fill="none" stroke="#f5a623" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
