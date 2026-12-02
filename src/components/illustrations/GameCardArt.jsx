export default function GameCardArt({ className = "w-full h-full" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 200"
      fill="none"
      role="img"
      aria-label="Game controller and sparkles"
    >
      <rect width="320" height="200" rx="20" fill="#17101F" />
      <path
        d="M0 120 Q80 80 160 110 T320 90 V200 H0 Z"
        fill="#8B5CF6"
        opacity="0.2"
      />
      <rect x="90" y="55" width="140" height="90" rx="28" fill="#D03737" />
      <circle cx="130" cy="95" r="10" fill="#100A1C" />
      <circle cx="165" cy="95" r="10" fill="#100A1C" />
      <circle cx="200" cy="75" r="12" fill="#FACC15" />
      <circle cx="220" cy="110" r="12" fill="#22D3EE" />
      <text x="160" y="170" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">
        Play!
      </text>
    </svg>
  );
}