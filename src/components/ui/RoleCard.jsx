import { Link } from "react-router-dom";
import FlipCard from "./FlipCard";
import SiteImage from "../SiteImage";
import RolePlaceholder from "../illustrations/RolePlaceholder";

const COLOR_BG = {
  "cathy-pink": "#EC4899",
  "cathy-violet": "#8B5CF6",
  "cathy-aqua": "#22D3EE",
  "cathy-success": "#2F9E44",
  "cathy-yellow": "#FACC15",
  "cathy-primary": "#D03737",
};

const COLOR_BORDER = {
  "cathy-pink": "border-cathy-pink/60",
  "cathy-violet": "border-cathy-violet/60",
  "cathy-aqua": "border-cathy-aqua/50",
  "cathy-success": "border-cathy-success/50",
  "cathy-yellow": "border-cathy-yellow/50",
  "cathy-primary": "border-cathy-primary/60",
};

/**
 * @param {"compact" | "featured"} variant — featured: roles page (no duplicate thumb, taller)
 */
export default function RoleCard({ role, variant = "compact", className = "" }) {
  const Icon = role.icon;
  const accent = COLOR_BG[role.color] ?? COLOR_BG["cathy-violet"];
  const borderAccent = COLOR_BORDER[role.color] ?? COLOR_BORDER["cathy-violet"];
  const isFeatured = variant === "featured";

  const front = isFeatured ? (
    <div
      className={`h-full min-h-full rounded-3xl border-2 ${borderAccent} bg-cathy-panel p-6 sm:p-8 flex flex-col gap-4 text-left shadow-card`}
    >
      <div className="flex items-center gap-4">
        <div
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 border-2 border-white/10"
          style={{ background: `${accent}33` }}
        >
          <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" aria-hidden />
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
          {role.title}
        </h3>
      </div>
      <p className="text-base sm:text-lg text-white/90 leading-relaxed">
        {role.summary}
      </p>
      <p className="text-sm font-mono text-cathy-violet-light pt-2 border-t border-white/10">
        Tap or press Space to flip · fun fact →
      </p>
    </div>
  ) : (
    <div className="h-full min-h-[240px] rounded-3xl border-2 border-white/15 bg-cathy-panel p-4 flex flex-col">
      <div className="aspect-square w-full max-h-[120px] mb-3 rounded-2xl overflow-hidden">
        {role.assetImage ? (
          <img
            src={role.assetImage}
            alt=""
            width={200}
            height={200}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <SiteImage
            name={role.imageKey}
            alt={`Illustration of a ${role.title}`}
            Illustration={RolePlaceholder}
            illustrationProps={{ accent }}
            className="w-full h-full"
            width={200}
            height={200}
          />
        )}
      </div>
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-5 h-5 text-cathy-aqua" aria-hidden />
        <h3 className="text-lg font-black text-white">{role.title}</h3>
      </div>
      <p className="text-base text-white/85 flex-1">{role.summary}</p>
      <p className="text-sm font-mono text-cathy-violet-light mt-2">
        Tap to flip · fun fact →
      </p>
    </div>
  );

  const back = (
    <div
      className={`h-full min-h-full rounded-3xl border-2 border-cathy-aqua/50 bg-cathy-surface text-left flex flex-col justify-center ${
        isFeatured ? "p-6 sm:p-8" : "p-5 min-h-[240px]"
      }`}
    >
      <p className="text-sm font-mono uppercase text-cathy-yellow mb-3">Fun fact!</p>
      <p
        className={`text-white leading-relaxed mb-5 ${
          isFeatured ? "text-base sm:text-lg" : "text-lg"
        }`}
      >
        {role.funFact}
      </p>
      {role.playRoleId && (
        <Link
          to="/play/avatar"
          className="text-cathy-aqua text-base sm:text-lg font-bold underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={(e) => e.stopPropagation()}
        >
          Try this in Career Sprint →
        </Link>
      )}
    </div>
  );

  const heightClass = isFeatured
    ? "h-[17.5rem] sm:h-[19rem] lg:h-[20rem]"
    : "h-[280px]";

  return (
    <FlipCard
      front={front}
      back={back}
      heightClass={heightClass}
      className={className}
    />
  );
}