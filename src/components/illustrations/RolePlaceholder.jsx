export default function RolePlaceholder({ accent = "#8B5CF6", className = "w-full h-full" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" role="img" aria-hidden>
      <rect width="200" height="200" rx="24" fill="#17101F" />
      <circle cx="100" cy="70" r="36" fill={accent} opacity="0.9" />
      <rect x="55" y="115" width="90" height="55" rx="18" fill={accent} opacity="0.5" />
      <circle cx="50" cy="45" r="12" fill="#FACC15" opacity="0.6" />
      <circle cx="160" cy="50" r="10" fill="#22D3EE" opacity="0.6" />
    </svg>
  );
}