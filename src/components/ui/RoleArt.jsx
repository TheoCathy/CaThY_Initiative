import { useState } from "react";
import RolePlaceholder from "../illustrations/RolePlaceholder";

const COLOR_BG = {
  "cathy-pink": "#EC4899",
  "cathy-violet": "#8B5CF6",
  "cathy-aqua": "#22D3EE",
  "cathy-success": "#2F9E44",
  "cathy-yellow": "#FACC15",
  "cathy-primary": "#D03737",
};

/**
 * @param {"default" | "featured"} size
 * @param {"inline" | "stacked"} layout — stacked: centered above card on roles page
 */
export default function RoleArt({
  role,
  className = "",
  size = "default",
  layout = "inline",
}) {
  const [failed, setFailed] = useState(false);
  const accent = COLOR_BG[role.color] ?? COLOR_BG["cathy-violet"];
  const featured = size === "featured";
  const stacked = featured && layout === "stacked";

  const shell = stacked
    ? "w-36 sm:w-40 mx-auto aspect-square"
    : featured
      ? "w-full max-w-[8rem] sm:w-28 shrink-0 aspect-square sm:aspect-auto sm:min-h-0"
      : "w-32 sm:w-40 lg:w-44 aspect-square";

  if (!role.assetImage || failed) {
    return (
      <div
        className={`${shell} rounded-3xl border-2 border-cathy-violet/40 overflow-hidden sticker bg-cathy-panel ${className}`}
      >
        <RolePlaceholder accent={accent} className="w-full h-full" />
      </div>
    );
  }

  return (
    <div
      className={`${shell} rounded-3xl border-2 border-white/15 bg-gradient-to-b from-cathy-panel to-cathy-secondary overflow-hidden sticker shadow-glow-violet ${className}`}
    >
      <img
        src={role.assetImage}
        alt={`CaThY character for ${role.title}`}
        width={stacked ? 220 : 176}
        height={stacked ? 220 : 176}
        loading="lazy"
        decoding="async"
        className={
          /\.(jpe?g|webp)(\?|$)/i.test(role.assetImage ?? "")
            ? "w-full h-full object-cover object-center"
            : "w-full h-full object-contain p-3"
        }
        onError={() => setFailed(true)}
      />
    </div>
  );
}