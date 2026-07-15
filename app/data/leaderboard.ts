interface RecentScore {
  player: string;
  game: string;
  score: number;
  time: string;
  color: "magenta" | "yellow" | "green" | "cyan";
}

interface TopPlayer {
  rank: number;
  player: string;
  score: number;
}

export const recentScores: RecentScore[] = [
  {
    player: "AlexGamer",
    game: "Pac-Man",
    score: 8450,
    time: "hace 2 min",
    color: "cyan",
  },
  {
    player: "NeonNinja",
    game: "Space Invaders",
    score: 12300,
    time: "hace 5 min",
    color: "magenta",
  },
  {
    player: "RetroKing",
    game: "Donkey Kong",
    score: 9870,
    time: "hace 8 min",
    color: "yellow",
  },
  {
    player: "PixelMaster",
    game: "Galaga",
    score: 11200,
    time: "hace 12 min",
    color: "green",
  },
  {
    player: "ArcadeChampion",
    game: "Asteroids",
    score: 15600,
    time: "hace 15 min",
    color: "cyan",
  },
  {
    player: "VintageViper",
    game: "Pac-Man",
    score: 7890,
    time: "hace 18 min",
    color: "magenta",
  },
];

export const topPlayers: TopPlayer[] = [
  { rank: 1, player: "ArcadeChampion", score: 45200 },
  { rank: 2, player: "RetroKing", score: 42890 },
  { rank: 3, player: "NeonNinja", score: 39450 },
  { rank: 4, player: "PixelMaster", score: 37600 },
  { rank: 5, player: "AlexGamer", score: 35200 },
  { rank: 6, player: "VintageViper", score: 33890 },
];
