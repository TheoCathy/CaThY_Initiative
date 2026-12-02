/**
 * Vite: bundled images in src/assets/images + public /assets fallbacks.
 * Missing files never break the build — SiteImage falls back to SVG.
 */
const bundled = import.meta.glob("../assets/images/*", {
  eager: true,
  query: "?url",
  import: "default",
});

import {
  DATA_SCIENTIST_IMAGE,
  ROBOT_BUILDER_IMAGE,
  CYBER_SECURITY_IMAGE,
} from "../data/roleImages";

/** Canonical filenames → existing public assets (spaces in legacy names) */
export const LEGACY_PUBLIC = {
  "home-hero-girl-coding.webp": "/assets/Start-an-adventure.png",
  "home-hero-friends.webp": "/assets/Girls-walking supportively.png",
  "game-success-yay.webp": "/assets/YAY-YOU-WON.png",
  "role-data-scientist.webp": DATA_SCIENTIST_IMAGE,
  "role-robot-builder.webp": ROBOT_BUILDER_IMAGE,
  "role-cyber-detective.webp": CYBER_SECURITY_IMAGE,
};

export function resolveAssetUrl(filename) {
  if (!filename) return null;
  const bundledKey = Object.keys(bundled).find((k) =>
    k.endsWith(`/${filename}`)
  );
  if (bundledKey) return bundled[bundledKey];
  if (LEGACY_PUBLIC[filename]) return LEGACY_PUBLIC[filename];
  return `/assets/${filename}`;
}