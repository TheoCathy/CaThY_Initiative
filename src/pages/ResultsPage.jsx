import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import PlayerCard from "../components/PlayerCard";
import { getRole } from "../data/roles";
import { useGame } from "../context/GameContext";
import PlayProgress from "../components/ui/PlayProgress";
import Confetti from "../components/ui/Confetti";
import SiteImage from "../components/SiteImage";
import GameCardArt from "../components/illustrations/GameCardArt";
import PlayNextCard from "../components/ui/PlayNextCard";
import { Button } from "../components/ui/Button";
import BadgePill from "../components/ui/BadgePill";
import { cardPop } from "../animations/variants";

export default function ResultsPage() {
  const navigate = useNavigate();
  const { avatarId, roleId, challengeComplete, resetSession } = useGame();
  const role = getRole(roleId);
  const [celebrate, setCelebrate] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!avatarId) navigate("/play/avatar", { replace: true });
    else if (!roleId) navigate("/play/role", { replace: true });
    else if (!challengeComplete) navigate("/play/challenge", { replace: true });
  }, [avatarId, roleId, challengeComplete, navigate]);

  useEffect(() => {
    const t = setTimeout(() => setCelebrate(false), 1200);
    return () => clearTimeout(t);
  }, []);

  if (!avatarId || !role || !challengeComplete) return null;

  const handlePlayAgain = () => {
    resetSession();
    navigate("/play/avatar");
  };

  return (
    <>
      <Confetti active={celebrate} />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-left">
        <PlayProgress step={4} total={4} />

        <motion.div
          className="text-center mb-8"
          initial="hidden"
          animate="visible"
          variants={cardPop(reduce)}
        >
          <motion.div
            className="mx-auto w-40 h-40 mb-4"
            animate={reduce ? undefined : { scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 0.6 }}
          >
            <SiteImage
              name="game-success-yay.webp"
              alt="Celebration — you won!"
              Illustration={GameCardArt}
              className="w-full h-full object-contain"
              width={160}
              height={160}
              lazy={false}
            />
          </motion.div>
          <h1 className="text-3xl font-black text-white mb-2">You did it!</h1>
          <p className="text-lg text-white/80 max-w-sm mx-auto">
            Player Card unlocked. You could be a {role.job} one day!
          </p>
          <motion.div
            className="flex justify-center gap-2 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 0.3 }}
            aria-label="Difficulty stars earned"
          >
            {["⭐", "⭐", "⭐"].map((s, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: reduce ? 0 : 0.4 + i * 0.15, type: "spring" }}
                className="text-2xl"
                aria-hidden
              >
                {s}
              </motion.span>
            ))}
          </motion.div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <BadgePill track="yellow">Mission Star</BadgePill>
            <BadgePill track="purple">Role Explorer</BadgePill>
          </div>
        </motion.div>

        <PlayerCard role={role} avatarId={avatarId} />

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={handlePlayAgain}>Try another role</Button>
          <Link to="/roles" className="min-h-[44px] inline-flex items-center justify-center px-6 rounded-full border-2 border-white/20 font-bold">
            Meet the roles
          </Link>
        </div>

        <div className="mt-12">
          <PlayNextCard excludeId="career-sprint" />
        </div>
      </div>
    </>
  );
}