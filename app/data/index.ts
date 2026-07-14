// Data models for Arcade Vault MVP
export interface Game {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  rating: number;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  games: Game[];
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  library: Game[];
}

// Mock Games
export const games: Game[] = [
  {
    id: "1",
    name: "Arkanoid Classic",
    description: "El clásico juego de bloques. ¡Rompe todos los ladrillos con tu bola!",
    category: "Arcade",
    image: "/images/arkanoid.png",
    rating: 4.5,
  },
  {
    id: "2",
    name: "Pac-Man Adventure",
    description: "Persigue fantasmas y recolecta puntos en este laberinto infinito.",
    category: "Maze",
    image: "/images/pacman.png",
    rating: 4.7,
  },
  {
    id: "3",
    name: "Space Invaders",
    description: "Defiende la tierra de los invasores espaciales.",
    category: "Shooter",
    image: "/images/space-invaders.png",
    rating: 4.6,
  },
  {
    id: "4",
    name: "Tetris Challenge",
    description: "Encaja las piezas correctamente. Reacciona rápido o perderás.",
    category: "Puzzle",
    image: "/images/tetris.png",
    rating: 4.8,
  },
  {
    id: "5",
    name: "Breakout",
    description: "Destruye todas las filas de ladrillos con precision.",
    category: "Arcade",
    image: "/images/breakout.png",
    rating: 4.4,
  },
  {
    id: "6",
    name: "Asteroids",
    description: "Dispara asteroides que vienen hacia ti. Sobrevive el máximo tiempo.",
    category: "Shooter",
    image: "/images/asteroids.png",
    rating: 4.3,
  },
  {
    id: "7",
    name: "Flappy Bird",
    description: "Atraviesa los tubos sin tocarlos. Un juego de precisión.",
    category: "Casual",
    image: "/images/flappy-bird.png",
    rating: 4.2,
  },
];

// Mock Rooms
export const rooms: Room[] = [
  {
    id: "arcade",
    name: "Arcade Clásico",
    description: "Los juegos arcade más icónicos de todos los tiempos.",
    games: games.filter((g) => g.category === "Arcade"),
  },
  {
    id: "shooters",
    name: "Shooters",
    description: "Juegos de acción y disparo intensos.",
    games: games.filter((g) => g.category === "Shooter"),
  },
  {
    id: "puzzles",
    name: "Puzzles",
    description: "Desafía tu mente con juegos de lógica.",
    games: games.filter((g) => g.category === "Puzzle"),
  },
  {
    id: "casual",
    name: "Casual",
    description: "Juegos relajantes para cualquier momento.",
    games: games.filter((g) => g.category === "Casual"),
  },
];

// Mock User
export const currentUser: User = {
  id: "user-1",
  name: "Juan Player",
  avatar: "/images/avatar-juan.png",
  library: games.slice(0, 3), // Los primeros 3 juegos en la biblioteca
};
