interface GameCoverProps {
  gameId: string;
  gameName: string;
}

const coverMap: Record<string, string> = {
  "1": "cover-bricks",    // Arkanoid
  "2": "cover-glot",      // Pac-Man
  "3": "cover-invaders",  // Space Invaders
  "4": "cover-tetro",     // Tetris
  "5": "cover-rocas",     // Breakout
  "6": "cover-rocas",     // Asteroids
  "7": "cover-rana",      // Flappy Bird
};

export function GameCover({ gameId, gameName }: GameCoverProps) {
  const coverClass = coverMap[gameId] || "cover-bricks";

  return (
    <div className={`w-full h-48 border border-gray-700 relative overflow-hidden ${coverClass}`}>
      {/* Label con categoría */}
      <div className="absolute left-2 bottom-2 text-xs font-bold px-2 py-1 bg-black/60 text-cyan-400 border border-cyan-400/30 z-10">
        {["Arcade", "Maze", "Shooter", "Puzzle", "Arcade", "Shooter", "Casual"][
          parseInt(gameId) - 1
        ]}
      </div>
    </div>
  );
}
