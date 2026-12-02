export default function HeroCoding({ className = "w-full h-full" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Girls coding together on laptops"
    >
      <ellipse cx="200" cy="300" rx="160" ry="20" fill="#8B5CF6" opacity="0.25" />
      <rect x="40" y="180" width="320" height="100" rx="24" fill="#221a2b" stroke="#A855F7" strokeWidth="3" />
      <rect x="60" y="200" width="280" height="60" rx="12" fill="#100A1C" />
      <text x="80" y="235" fill="#22D3EE" fontFamily="monospace" fontSize="14">
        &lt;code fun=&quot;true&quot; /&gt;
      </text>
      <circle cx="120" cy="130" r="42" fill="#F9A8D4" />
      <circle cx="280" cy="120" r="40" fill="#FDE68A" />
      <path
        d="M95 175 Q120 200 145 175"
        stroke="#100A1C"
        strokeWidth="4"
        fill="none"
      />
      <path
        d="M255 165 Q280 195 305 165"
        stroke="#100A1C"
        strokeWidth="4"
        fill="none"
      />
      <rect x="88" y="155" width="24" height="8" rx="4" fill="#100A1C" />
      <rect x="268" y="148" width="24" height="8" rx="4" fill="#100A1C" />
      <path d="M155 185 L175 220 L195 185 Z" fill="#D03737" />
      <path d="M215 175 L235 210 L255 175 Z" fill="#EC4899" />
      <circle cx="330" cy="60" r="28" fill="#22D3EE" opacity="0.6" />
      <circle cx="50" cy="80" r="18" fill="#FACC15" opacity="0.5" />
    </svg>
  );
}