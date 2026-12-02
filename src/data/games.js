export const EARNABLE_BADGES = [
  { id: "mission-star", label: "Mission Star", emoji: "⭐" },
  { id: "role-explorer", label: "Role Explorer", emoji: "🔍" },
  { id: "hack-stopper", label: "Hack Stopper", emoji: "🛡️" },
  { id: "career-curious", label: "Career Curious", emoji: "💡" },
];

export const GAMES = [
  {
    id: "career-sprint",
    title: "Career Sprint",
    tagline: "The school app got hacked. Can you help?",
    description: "Pick a role. Solve the puzzle. Unlock your Player Card.",
    path: "/play/avatar",
    imageKey: "game-card-career-sprint.webp",
    ageTracks: ["explorers", "creators"],
    difficulty: 2,
    badges: ["mission-star", "role-explorer", "hack-stopper"],
  },
];