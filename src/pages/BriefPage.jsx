import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AvatarBadge from "../components/AvatarBadge";
import { getRole } from "../data/roles";
import { useGame } from "../context/GameContext";
import PlayProgress from "../components/ui/PlayProgress";
import { Button } from "../components/ui/Button";
import BadgePill from "../components/ui/BadgePill";
import { fadeUp } from "../animations/variants";

export default function BriefPage() {
  const navigate = useNavigate();
  const { avatarId, roleId } = useGame();
  const role = getRole(roleId);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!avatarId) navigate("/play/avatar", { replace: true });
    else if (!roleId) navigate("/play/role", { replace: true });
  }, [avatarId, roleId, navigate]);

  if (!avatarId || !role) return null;

  const Icon = role.icon;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-left">
      <PlayProgress step={3} total={4} />

      <motion.div initial="hidden" animate="visible" variants={fadeUp(reduce)}>
        <div className="rounded-3xl border-2 border-cathy-primary/50 bg-cathy-panel p-6 mb-6">
          <div className="flex flex-wrap gap-2 mb-4">
            <BadgePill track="explorers">Explorers</BadgePill>
            <BadgePill track="creators">Creators</BadgePill>
          </div>
          <ul className="space-y-3 text-lg text-white/90 list-none">
            <li>🚨 School app hacked!</li>
            <li>🕗 8:45am — results day</li>
            <li>
              🦸 You&apos;re the <strong className="text-cathy-pink">{role.codename}</strong>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl p-6 border-2 border-cathy-border bg-cathy-surface">
          <div className="flex items-center gap-4 mb-4">
            <AvatarBadge avatarId={avatarId} size="lg" />
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: role.avatarAccent }}
            >
              <Icon className="w-6 h-6 text-white" aria-hidden />
            </div>
            <div>
              <div className="text-xl font-black text-white">{role.codename}</div>
              <div className="text-sm text-white/50 font-mono">{role.job}</div>
            </div>
          </div>
          <p className="text-lg text-white/90 mb-6">{role.brief}</p>
          <Button onClick={() => navigate("/play/challenge")}>
            Start challenge <ArrowRight className="w-4 h-4" aria-hidden />
          </Button>
        </div>

        <div className="mt-4">
          <Link
            to="/play/role"
            className="min-h-[44px] inline-flex items-center text-sm text-white/50 hover:text-white/70"
          >
            ← Different role
          </Link>
        </div>
      </motion.div>
    </div>
  );
}