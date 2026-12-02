import { Link, useLocation } from "react-router-dom";
import AnimatedOutlet from "./motion/PageTransition";
import AvatarBadge from "./AvatarBadge";
import { useGame } from "../context/GameContext";
import { getRole } from "../data/roles";
import { BRAND } from "../data/brand";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/games", label: "Games" },
  { to: "/roles", label: "Roles" },
  { to: "/partners", label: "Partners" },
  { to: "/about", label: "About" },
];

export default function Layout() {
  const { pathname } = useLocation();
  const { avatarId, roleId } = useGame();
  const role = roleId ? getRole(roleId) : null;

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-4 focus:bg-cathy-primary focus:text-white"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b-2 border-cathy-border bg-cathy-secondary/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 group min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cathy-aqua rounded-lg"
          >
            {/* Logo slot — replace this span with <img src="..." alt="CaThY" /> when ready */}
            <span className="font-mono text-sm sm:text-base tracking-widest text-white font-black uppercase">
              CaThY
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            {NAV.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`min-h-[44px] inline-flex items-center px-3 py-2 rounded-full text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cathy-aqua ${
                  pathname === to
                    ? "bg-cathy-violet/30 text-cathy-violet-light"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {avatarId && (
            <div className="flex items-center gap-2 pl-2 border-l border-cathy-border">
              <AvatarBadge avatarId={avatarId} size="sm" />
              {role && (
                <span className="hidden lg:block text-xs font-mono text-white/50 max-w-[120px] truncate">
                  {role.codename}
                </span>
              )}
            </div>
          )}
        </div>

        <nav className="md:hidden flex border-t border-cathy-border" aria-label="Main mobile">
          {NAV.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex-1 min-h-[44px] flex items-center justify-center text-xs font-bold ${
                pathname === to ? "text-cathy-primary" : "text-white/50"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main id="main-content" className="flex-1 flex flex-col">
        <AnimatedOutlet />
      </main>

      <footer className="border-t-2 border-cathy-border py-8 px-4 bg-cathy-panel/50">
        <div className="max-w-6xl mx-auto text-center space-y-3">
          <p className="text-lg font-black text-white">{BRAND.tagline}</p>
          <p className="text-white/70 text-sm font-mono">{BRAND.founder}</p>
          <p>
            <a
              href={`mailto:${BRAND.email}`}
              className="text-cathy-aqua font-bold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {BRAND.email}
            </a>
          </p>
          <p className="text-white/40 text-xs max-w-md mx-auto">
            {BRAND.initiative} · Avatars only — no personal data collected.
          </p>
          <Link
            to="/how-it-works"
            className="text-xs text-white/40 underline focus-visible:outline focus-visible:outline-2"
          >
            How it works
          </Link>
        </div>
      </footer>
    </div>
  );
}