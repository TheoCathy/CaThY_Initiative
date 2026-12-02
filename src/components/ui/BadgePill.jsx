const TRACK_STYLES = {
  explorers: "bg-cathy-aqua/20 text-cathy-aqua border-cathy-aqua/50",
  creators: "bg-cathy-pink/20 text-cathy-pink border-cathy-pink/50",
  purple: "bg-cathy-violet/25 text-cathy-violet-light border-cathy-violet/40",
  yellow: "bg-cathy-yellow/20 text-cathy-yellow border-cathy-yellow/50",
};

export default function BadgePill({ children, track = "purple", className = "" }) {
  return (
    <span
      className={`inline-flex items-center min-h-[28px] px-3 py-1 rounded-full text-sm font-bold border-2 sticker ${TRACK_STYLES[track] ?? TRACK_STYLES.purple} ${className}`}
    >
      {children}
    </span>
  );
}