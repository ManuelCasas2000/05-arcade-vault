"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { games } from "@/app/data";
import { GameCover } from "@/app/components/GameCover";

const CATEGORIES = ["TODOS", "Arcade", "Maze", "Shooter", "Puzzle", "Casual"];

export default function SalaPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("TODOS");

  const filteredGames = useMemo(() => {
    return games.filter(
      (g) =>
        (selectedCategory === "TODOS" || g.category === selectedCategory) &&
        g.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, selectedCategory]);

  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <h1 className="text-5xl font-bold text-yellow-400 mb-4">
            ARCADE VAULT
          </h1>
          <p className="text-gray-400 text-lg">
            INSERTA UNA MONEDA PARA JUGAR <span>_</span>
          </p>
        </section>

        {/* Filters Section */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 px-4 py-3 flex items-center gap-3">
            <span className="text-cyan-400 text-xl">⌕</span>
            <input
              type="text"
              placeholder="Buscar un juego por nombre…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-500"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded text-sm font-bold uppercase tracking-wider transition ${
                  selectedCategory === cat
                    ? "bg-pink-600 text-white border border-pink-500"
                    : "bg-gray-800 text-gray-300 border border-gray-700 hover:border-gray-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Games Grid */}
        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredGames.map((game) => (
              <Link
                key={game.id}
                href={`/detalle/${game.id}`}
                className="group bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition transform hover:scale-105 shadow-lg cursor-pointer"
              >
                {/* Card Image */}
                <GameCover gameId={game.id} gameName={game.name} />

                {/* Card Content */}
                <div className="p-4">
                  {/* Title */}
                  <h2 className="text-xl font-bold mb-2 text-yellow-400 group-hover:text-yellow-300 transition">
                    {game.name}
                  </h2>

                  {/* Description */}
                  <p className="text-sm text-gray-300 mb-3 line-clamp-2">
                    {game.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-gray-700 px-3 py-1 rounded text-gray-200">
                      {game.category}
                    </span>
                    <span className="text-yellow-400 font-semibold">⭐ {game.rating}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-pink-500 text-lg font-bold mb-2">NO HAY RESULTADOS</p>
            <p className="text-gray-500">Intenta otra búsqueda o categoría.</p>
          </div>
        )}

        {/* Link to Hall of Fame */}
        <div className="text-center">
          <Link
            href="/salon"
            className="inline-block px-8 py-3 bg-cyan-400 text-black font-bold rounded-lg hover:bg-cyan-300 transition"
          >
            🏆 Ver Salón de la Fama
          </Link>
        </div>
      </div>
    </div>
  );
}
