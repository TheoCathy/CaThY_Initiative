export default function WaveDivider({ flip }) {
  return (
    <svg
      className={`w-full h-12 text-cathy-panel ${flip ? "rotate-180" : ""}`}
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M0,30 Q150,60 300,30 T600,30 T900,30 T1200,30 L1200,60 L0,60 Z"
        fill="currentColor"
      />
    </svg>
  );
}