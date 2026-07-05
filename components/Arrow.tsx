// Decorative arrow used between process steps
export default function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 12"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 6 H34 M30 1 L35 6 L30 11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
