import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { AVATARS } from "../data/avatars";
import AvatarBadge from "../components/AvatarBadge";
import { useGame } from "../context/GameContext";
import PlayProgress from "../components/ui/PlayProgress";
import { Button } from "../components/ui/Button";
import { cardPop, staggerContainer } from "../animations/variants";

export default function AvatarSelectPage() {
  const navigate = useNavigate();
  const { setAvatar, hasSession } = useGame();
  const [selected, setSelected] = useState(null);
  const reduce = useReducedMotion();

  const handleContinue = () => {
    if (!selected) return;
    setAvatar(selected);
    navigate("/play/role");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-left">
      <PlayProgress step={1} total={4} />
      <div className="text-center mb-8">
        <BadgeLine />
        <h1 className="text-3xl sm:text-4xl font-black mb-2">
          Pick your <span className="text-gradient">avatar</span>
        </h1>
        <p className="text-lg text-white/80 max-w-md mx-auto">
          That&apos;s you in the game. No name — just pick one!
        </p>
      </div>

      {hasSession && (
        <div className="mb-6 p-4 rounded-2xl border-2 border-cathy-yellow/40 bg-cathy-yellow/10 text-base text-white/90 text-center">
          New avatar = new mission.{" "}
          <Link to="/play/brief" className="text-cathy-aqua font-bold underline">
            Continue current mission →
          </Link>
        </div>
      )}

      <motion.div
        className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4 mb-8"
        variants={staggerContainer(reduce)}
        initial="hidden"
        animate="visible"
      >
        {AVATARS.map((avatar) => {
          const isSelected = selected === avatar.id;
          return (
            <motion.button
              key={avatar.id}
              type="button"
              variants={cardPop(reduce)}
              whileTap={reduce ? undefined : { scale: 0.95 }}
              onClick={() => setSelected(avatar.id)}
              className={`flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl border-2 min-h-[88px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cathy-aqua ${
                isSelected
                  ? "border-cathy-primary bg-cathy-primary/15 shadow-glow-red"
                  : "border-cathy-border bg-cathy-panel hover:border-cathy-violet"
              }`}
            >
              <AvatarBadge avatarId={avatar.id} size="lg" ring={isSelected} />
              <span className="text-xs font-mono text-white/70">{avatar.name}</span>
            </motion.button>
          );
        })}
      </motion.div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Button disabled={!selected} onClick={handleContinue}>
          Choose role
        </Button>
        <Link
          to="/games"
          className="min-h-[44px] inline-flex items-center text-sm text-white/50 hover:text-white/70"
        >
          ← Games hub
        </Link>
      </div>
    </div>
  );
}

function BadgeLine() {
  return (
    <p className="inline-flex items-center gap-2 text-cathy-primary mb-3 font-mono text-xs uppercase tracking-widest">
      <Sparkles className="w-4 h-4" aria-hidden />
      Step 1
    </p>
  );
}