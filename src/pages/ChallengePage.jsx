import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import AvatarBadge from "../components/AvatarBadge";
import { CHALLENGES } from "../challenges";
import { getRole } from "../data/roles";
import { ROLE_HINTS } from "../data/hints";
import { useGame } from "../context/GameContext";
import PlayProgress from "../components/ui/PlayProgress";
import StepList from "../components/ui/StepList";
import { FcRules, FcCursor, FcCheckmark } from "react-icons/fc";
import { fadeUp } from "../animations/variants";

const PLAY_STEPS = [
  { text: "Read the mission in the box.", icon: FcRules },
  { text: "Tap or click your answers.", icon: FcCursor },
  { text: "Hit check — unlock your card!", icon: FcCheckmark },
];

export default function ChallengePage() {
  const navigate = useNavigate();
  const { avatarId, roleId, completeChallenge } = useGame();
  const role = getRole(roleId);
  const [showHint, setShowHint] = useState(false);
  const [stepsDone, setStepsDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!avatarId) navigate("/play/avatar", { replace: true });
    else if (!roleId) navigate("/play/role", { replace: true });
  }, [avatarId, roleId, navigate]);

  useEffect(() => {
    const t = setTimeout(() => setStepsDone(true), reduce ? 100 : 900);
    return () => clearTimeout(t);
  }, [reduce]);

  if (!avatarId || !role) return null;

  const Challenge = CHALLENGES[role.id];

  const handleDone = () => {
    completeChallenge();
    navigate("/play/results");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-left">
      <PlayProgress step={4} total={4} />

      <div className="flex items-center justify-between mb-4 gap-3">
        <div className="flex items-center gap-3">
          <AvatarBadge avatarId={avatarId} size="sm" />
          <p className="text-sm font-bold text-white">{role.codename}</p>
        </div>
        <Link
          to="/play/brief"
          className="min-h-[44px] inline-flex items-center text-white/50 text-sm font-mono hover:text-white/70"
        >
          ← Brief
        </Link>
      </div>

      {!stepsDone ? (
        <StepList steps={PLAY_STEPS} />
      ) : (
        <motion.div initial="hidden" animate="visible" variants={fadeUp(reduce)}>
          <div className="flex flex-wrap gap-3 mb-4">
            <button
              type="button"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-cathy-yellow/50 bg-cathy-yellow/10 text-white font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-cathy-aqua"
              aria-expanded={showHint}
              onClick={() => setShowHint((h) => !h)}
            >
              <Lightbulb className="w-5 h-5 text-cathy-yellow" aria-hidden />
              {showHint ? "Hide hint" : "Stuck? Hint"}
            </button>
          </div>
          {showHint && (
            <p className="mb-4 p-4 rounded-2xl border-2 border-cathy-aqua/40 bg-cathy-aqua/10 text-lg text-white/90">
              {ROLE_HINTS[role.id]}
            </p>
          )}

          <Challenge onDone={handleDone} />
        </motion.div>
      )}
    </div>
  );
}