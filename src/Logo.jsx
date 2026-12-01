// Cartsmart logo: a shopping cart whose basket is a yellow shelf price tag.
export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 48 41" aria-hidden="true">
      <path d="M2 4h7l2.2 6" fill="none" stroke="#1e4a36" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 9h35l-4.5 18H15z" fill="#ffd84a" stroke="#1e4a36" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M22.5 13.5v10M25.5 15.5h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4.5" fill="none" stroke="#1e4a36" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M15 27l-1 4h27" fill="none" stroke="#1e4a36" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17" cy="37" r="3.3" fill="#1e4a36" />
      <circle cx="37" cy="37" r="3.3" fill="#1e4a36" />
    </svg>
  );
}
