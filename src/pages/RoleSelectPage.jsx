import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ROLES } from "../data/roles";
import AvatarBadge from "../components/AvatarBadge";
import { useGame } from "../context/GameContext";
import PlayProgress from "../components/ui/PlayProgress";
import SiteImage from "../components/SiteImage";
import RolePlaceholder from "../components/illustrations/RolePlaceholder";
import { cardPop, staggerContainer } from "../animations/variants";

const ROLE_IMAGES = {
  builder: "role-game-developer.webp",
  designer: "role-app-designer.webp",
  detective: "role-data-scientist.webp",
  guardian: "role-cyber-detective.webp",
  storyteller: "role-ai-engineer.webp",
};

export default function RoleSelectPage() {
  const navigate = useNavigate();
  const { avatarId, setRole } = useGame();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!avatarId) navigate("/play/avatar", { replace: true });
  }, [avatarId, navigate]);

  if (!avatarId) return null;

  const selectRole = (roleId) => {
    setRole(roleId);
    navigate("/play/brief");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-left">
      <PlayProgress step={2} total={4} />
      <div className="flex items-center gap-3 mb-6">
        <AvatarBadge avatarId={avatarId} size="md" />
        <h1 className="text-2xl sm:text-3xl font-black">
          Pick <span className="text-cathy-pink">one</span> role
        </h1>
      </div>

      <p className="text-lg text-white/80 mb-8 max-w-lg">
        The school app needs you. One hero per mission!
      </p>

      <motion.div
        className="grid sm:grid-cols-2 gap-4 mb-8"
        variants={staggerContainer(reduce)}
        initial="hidden"
        animate="visible"
      >
        {ROLES.map((role) => {
          const Icon = role.icon;
          return (
            <motion.button
              key={role.id}
              type="button"
              variants={cardPop(reduce)}
              whileHover={reduce ? undefined : { y: -4 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              onClick={() => selectRole(role.id)}
              className="text-left rounded-3xl p-4 border-2 border-cathy-border bg-cathy-panel hover:border-cathy-violet focus-visible:outline focus-visible:outline-2 focus-visible:outline-cathy-aqua"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border-2 border-white/10">
                  <SiteImage
                    name={ROLE_IMAGES[role.id] ?? "role-app-designer.webp"}
                    alt=""
                    Illustration={RolePlaceholder}
                    illustrationProps={{ accent: role.avatarAccent }}
                    className="w-full h-full"
                    width={80}
                    height={80}
                    lazy={false}
                  />
                </div>
                <Icon className="w-6 h-6 text-cathy-aqua" aria-hidden />
              </div>
              <div className="text-lg font-bold text-white">{role.codename}</div>
              <div className="text-sm text-white/50 font-mono">{role.job}</div>
              <p className="text-sm text-cathy-aqua mt-2 italic">&quot;{role.tagline}&quot;</p>
            </motion.button>
          );
        })}
      </motion.div>

      <Link
        to="/play/avatar"
        className="min-h-[44px] inline-flex items-center text-sm text-white/50 hover:text-white/70"
      >
        ← Change avatar
      </Link>
    </div>
  );
}