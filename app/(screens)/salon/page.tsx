"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { games } from "@/app/data";

// Mock leaderboard data
const generateLeaderboard = (gameId: string) => [
  { rank: 1, name: "SHADOW_FOX", score: 125000, date: "14/07/2026" },
  { rank: 2, name: "NEO_CAPTAIN", score: 98500, date: "13/07/2026" },
  { rank: 3, name: "PIXEL_MASTER", score: 87300, date: "12/07/2026" },
  { rank: 4, name: "ARCADE_KING", score: 76200, date: "11/07/2026" },
  { rank: 5, name: "RETRO_GAMER", score: 65100, date: "10/07/2026" },
  { rank: 6, name: "NEON_SPEED", score: 54800, date: "09/07/2026" },
  { rank: 7, name: "CYBER_SURGE", score: 43200, date: "08/07/2026" },
  { rank: 8, name: "PLASMA_WAVE", score: 32100, date: "07/07/2026" },
  { rank: 9, name: "VOLT_STRIKE", score: 21900, date: "06/07/2026" },
  { rank: 10, name: "LASER_BOLT", score: 15600, date: "05/07/2026" },
];

export default function SalonPage() {
  const [selectedGameId, setSelectedGameId] = useState("1");
  const leaderboard = generateLeaderboard(selectedGameId);
  const topThree = leaderboard.slice(0, 3);

  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Link
          href="/sala"
          className="text-gray-300 hover:text-yellow-400 transition mb-8 inline-block"
        >
          ← Volver a la Sala
        </Link>

        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-yellow-400 mb-2">SALÓN DE LA FAMA</h1>
          <p className="text-gray-400 text-sm uppercase tracking-widest">
            Los nombres que nunca se borran de la pantalla
          </p>
        </div>

        {/* Game Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {games.map((game) => (
            <button
              key={game.id}
              onClick={() => setSelectedGameId(game.id)}
              className={`px-4 py-2 rounded text-sm font-bold uppercase tracking-wider transition ${
                selectedGameId === game.id
                  ? "bg-pink-600 text-white border border-pink-500"
                  : "bg-gray-800 text-gray-300 border border-gray-700 hover:border-gray-600"
              }`}
            >
              {game.name.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* 2nd Place */}
          <div className="bg-gray-800 rounded-lg p-6 border-2 border-gray-500 text-center">
            <div className="text-4xl font-bold text-gray-400 mb-2">🥈</div>
            <div className="text-6xl font-bold text-gray-400 mb-2">02</div>
            <p className="text-lg font-bold mb-2">{topThree[1].name}</p>
            <p className="text-2xl font-bold text-cyan-400 mb-2">
              {topThree[1].score.toLocaleString("es-ES")}
            </p>
            <p className="text-sm text-gray-500">{topThree[1].date}</p>
          </div>

          {/* 1st Place (Champion) */}
          <div className="bg-gradient-to-b from-yellow-600 to-yellow-800 rounded-lg p-6 border-2 border-yellow-400 text-center transform md:scale-110">
            <div className="text-sm font-bold text-yellow-300 mb-2 uppercase tracking-widest">⭐ Campeón</div>
            <div className="text-8xl font-bold text-yellow-300 mb-4">01</div>
            <p className="text-xl font-bold text-yellow-100 mb-2">{topThree[0].name}</p>
            <p className="text-3xl font-bold text-yellow-200 mb-2">
              {topThree[0].score.toLocaleString("es-ES")}
            </p>
            <p className="text-sm text-yellow-600">{topThree[0].date}</p>
          </div>

          {/* 3rd Place */}
          <div className="bg-gray-800 rounded-lg p-6 border-2 border-orange-600 text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">🥉</div>
            <div className="text-6xl font-bold text-orange-600 mb-2">03</div>
            <p className="text-lg font-bold mb-2">{topThree[2].name}</p>
            <p className="text-2xl font-bold text-cyan-400 mb-2">
              {topThree[2].score.toLocaleString("es-ES")}
            </p>
            <p className="text-sm text-gray-500">{topThree[2].date}</p>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 mb-12">
          {/* Table Header */}
          <div className="grid grid-cols-4 gap-4 bg-gray-900 p-4 font-bold text-sm uppercase tracking-widest text-gray-400 border-b border-gray-700">
            <div>Rango</div>
            <div>Jugador</div>
            <div>Puntuación</div>
            <div>Fecha</div>
          </div>

          {/* Table Rows */}
          <div>
            {leaderboard.map((player, index) => (
              <div
                key={player.rank}
                className={`grid grid-cols-4 gap-4 p-4 border-b border-gray-700 ${
                  index === 0
                    ? "bg-yellow-900/30 border-l-4 border-l-yellow-400"
                    : index === 1
                    ? "bg-gray-700/30 border-l-4 border-l-gray-400"
                    : index === 2
                    ? "bg-orange-900/30 border-l-4 border-l-orange-600"
                    : ""
                }`}
              >
                <div
                  className={`font-bold text-sm ${
                    index < 3
                      ? index === 0
                        ? "text-yellow-400"
                        : index === 1
                        ? "text-gray-400"
                        : "text-orange-600"
                      : "text-gray-500"
                  }`}
                >
                  #{String(player.rank).padStart(2, "0")}
                </div>
                <div className="font-bold">{player.name}</div>
                <div
                  className={`font-bold text-right ${
                    index < 3
                      ? index === 0
                        ? "text-yellow-400"
                        : index === 1
                        ? "text-gray-400"
                        : "text-orange-600"
                      : "text-cyan-400"
                  }`}
                >
                  {player.score.toLocaleString("es-ES")}
                </div>
                <div className="text-gray-500 text-sm">{player.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Return Button */}
        <div className="text-center">
          <Link
            href="/sala"
            className="inline-block px-8 py-4 bg-yellow-400 text-black font-bold text-lg rounded-lg hover:bg-yellow-300 transition"
          >
            ← Volver a la Sala
          </Link>
        </div>
      </div>
    </div>
  );
}
