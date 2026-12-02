import { motion, useReducedMotion } from "framer-motion";
import { cardPop } from "../../animations/variants";
import BadgePill from "./BadgePill";
import SiteImage from "../SiteImage";
import GameCardArt from "../illustrations/GameCardArt";
import { Button } from "./Button";

function DifficultyStars({ level }) {
  return (
    <div className="flex gap-0.5" aria-label={`Difficulty ${level} of 3`}>
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={i <= level ? "text-cathy-yellow" : "text-white/25"}
          aria-hidden
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function GameCard({ game, layoutId }) {
  const reduce = useReducedMotion();

  return (
    <motion.li
      layout={!reduce}
      layoutId={layoutId}
      initial="hidden"
      animate="visible"
      exit={reduce ? undefined : { opacity: 0, scale: 0.95 }}
      variants={cardPop(reduce)}
      className="list-none"
    >
      <motion.article
        className="rounded-3xl overflow-hidden border-2 border-cathy-border bg-cathy-panel shadow-card h-full flex flex-col"
        whileHover={reduce ? undefined : { y: -8 }}
      >
        <div className="aspect-video w-full overflow-hidden border-b-2 border-cathy-border">
          <SiteImage
            name={game.imageKey}
            alt={`${game.title} game artwork`}
            Illustration={GameCardArt}
            className="w-full h-full object-cover"
            width={640}
            height={360}
          />
        </div>
        <div className="p-5 flex flex-col flex-1 gap-3 text-left">
          <div className="flex flex-wrap gap-2">
            {game.ageTracks.includes("explorers") && (
              <BadgePill track="explorers">Explorers 8–11</BadgePill>
            )}
            {game.ageTracks.includes("creators") && (
              <BadgePill track="creators">Creators 12–15</BadgePill>
            )}
          </div>
          <h3 className="text-2xl font-black text-white">{game.title}</h3>
          <p className="text-lg text-white/80">{game.tagline}</p>
          <div className="flex items-center justify-between mt-auto pt-2">
            <DifficultyStars level={game.difficulty} />
            <Button to={game.path} variant="primary" className="text-base px-5 py-2 min-h-[44px]">
              Play
            </Button>
          </div>
        </div>
      </motion.article>
    </motion.li>
  );
}