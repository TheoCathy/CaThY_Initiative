import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "../../animations/variants";
import GameCard from "./GameCard";
import { GAMES } from "../../data/games";

export default function PlayNextCard({ excludeId = "career-sprint" }) {
  const reduce = useReducedMotion();
  const next = GAMES.filter((g) => g.id !== excludeId);

  if (next.length === 0) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp(reduce)}
        className="rounded-3xl border-2 border-dashed border-cathy-violet/50 p-6 text-center"
      >
        <p className="text-lg text-white/80">More games coming soon!</p>
      </motion.div>
    );
  }

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={fadeUp(reduce)}
      aria-labelledby="play-next-heading"
    >
      <h2 id="play-next-heading" className="text-2xl font-black mb-4">
        Play next
      </h2>
      <ul className="grid gap-6">
        {next.map((game) => (
          <GameCard key={game.id} game={game} layoutId={`game-${game.id}`} />
        ))}
      </ul>
    </motion.section>
  );
}