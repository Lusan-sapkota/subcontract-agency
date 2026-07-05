// Mountain-peak mark for "Everest Ops" — peaks with a small ops indicator.
export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="everest-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c2410c" />
          <stop offset="100%" stopColor="#3f6b3a" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="#fffdf8"
        stroke="#e7e2d4"
      />
      {/* Sun / ops indicator */}
      <circle cx="29" cy="13" r="2" fill="url(#everest-grad)" />
      {/* Back peak */}
      <path
        d="M 6 28 L 14 17 L 19 22 L 22 19 L 26 23 L 34 28 Z"
        fill="url(#everest-grad)"
        opacity="0.55"
      />
      {/* Front peak (Everest) */}
      <path
        d="M 4 30 L 15 14 L 20 20 L 24 16 L 36 30 Z"
        fill="url(#everest-grad)"
      />
      {/* Snow caps */}
      <path d="M 15 14 L 17.5 17 L 12.5 17 Z" fill="#fffdf8" opacity="0.9" />
      <path d="M 24 16 L 25.8 18.2 L 22.2 18.2 Z" fill="#fffdf8" opacity="0.9" />
    </svg>
  );
}
