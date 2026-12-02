import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from "framer-motion";
import SectionHeader from "../components/ui/SectionHeader";
import GameCard from "../components/ui/GameCard";
import BadgePill from "../components/ui/BadgePill";
import { GAMES, EARNABLE_BADGES } from "../data/games";
import { fadeUp } from "../animations/variants";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "explorers", label: "Explorers", track: "explorers" },
  { id: "creators", label: "Creators", track: "creators" },
];

export default function GamesPage() {
  const [filter, setFilter] = useState("all");
  const reduce = useReducedMotion();

  const filtered = GAMES.filter((g) => {
    if (filter === "all") return true;
    return g.ageTracks.includes(filter);
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <SectionHeader
        eyebrow="Games hub"
        title="Pick a game"
        subtitle="Badges are just for fun — nothing leaves your device."
      />

      <div
        className="flex flex-wrap gap-2 mb-8"
        role="tablist"
        aria-label="Filter games by age track"
      >
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            className={`min-h-[44px] px-5 rounded-full font-bold border-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cathy-aqua ${
              filter === f.id
                ? "bg-cathy-primary border-cathy-primary text-white"
                : "border-cathy-border text-white/70 hover:border-cathy-violet"
            }`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <LayoutGroup>
        <motion.ul
          layout={!reduce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((game) => (
              <GameCard key={game.id} game={game} layoutId={`hub-${game.id}`} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp(reduce)}
        aria-labelledby="badges-heading"
      >
        <h2 id="badges-heading" className="text-2xl font-black text-white mb-4 text-left">
          Badges you can earn
        </h2>
        <ul className="flex flex-wrap gap-3">
          {EARNABLE_BADGES.map((b) => (
            <li key={b.id}>
              <BadgePill track="yellow" className="text-base gap-2">
                <span aria-hidden>{b.emoji}</span> {b.label}
              </BadgePill>
            </li>
          ))}
        </ul>
      </motion.section>
    </div>
  );
}