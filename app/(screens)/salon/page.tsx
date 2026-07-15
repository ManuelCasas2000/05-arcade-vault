"use client";

import { useState } from "react";
import Link from "next/link";
import { games } from "@/app/data";

const ARCADE_GAMES = [
  "BLOQUE BUSTER",
  "CAÍDA",
  "SERPENTINA",
  "GLOTÓN",
  "INVASORES",
  "ROCAS",
  "RANARIA",
  "DUELO PIXEL",
];

const generateLeaderboard = () => [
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
  const leaderboard = generateLeaderboard();
  const topThree = leaderboard.slice(0, 3);

  return (
    <div className="av-main">
      <div className="av-hall">
        {/* Header */}
        <div className="hall-head">
          <h1>SALÓN DE LA FAMA</h1>
          <p>LOS NOMBRES QUE NUNCA SE BORRAN DE LA PANTALLA</p>
        </div>

        {/* Game Tabs */}
        <div className="hall-tabs">
          {ARCADE_GAMES.map((gameTitle, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedGameId(String(idx + 1))}
              className={`chip ${selectedGameId === String(idx + 1) ? "active" : ""}`}
            >
              {gameTitle}
            </button>
          ))}
        </div>

        {/* PODIUM */}
        <div className="podium">
          {/* Silver: 2nd */}
          <div className="podium-slot silver">
            <div className="rank-num">🥈</div>
            <div className="name">{topThree[1].name}</div>
            <div className="score">{topThree[1].score.toLocaleString("es-ES")}</div>
            <div className="date">{topThree[1].date}</div>
          </div>

          {/* Gold: 1st */}
          <div className="podium-slot gold">
            <div className="rank-num">⭐</div>
            <div className="name">{topThree[0].name}</div>
            <div className="score">{topThree[0].score.toLocaleString("es-ES")}</div>
            <div className="date">{topThree[0].date}</div>
          </div>

          {/* Bronze: 3rd */}
          <div className="podium-slot bronze">
            <div className="rank-num">🥉</div>
            <div className="name">{topThree[2].name}</div>
            <div className="score">{topThree[2].score.toLocaleString("es-ES")}</div>
            <div className="date">{topThree[2].date}</div>
          </div>
        </div>

        {/* FULL LEADERBOARD TABLE */}
        <div className="hall-table" style={{ marginTop: "48px" }}>
          <div className="th">
            <div className="rk" style={{ width: "80px" }}>RANGO</div>
            <div className="pl" style={{ flex: 1 }}>JUGADOR</div>
            <div className="sc" style={{ width: "140px", textAlign: "right" }}>PUNTUACIÓN</div>
            <div className="dt" style={{ width: "100px", textAlign: "right" }}>FECHA</div>
          </div>

          {leaderboard.map((player, index) => (
            <div
              key={player.rank}
              className={`tr ${index === 0 ? "top1" : index === 1 ? "top2" : index === 2 ? "top3" : ""}`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="rk" style={{ width: "80px" }}>
                #{String(player.rank).padStart(2, "0")}
              </div>
              <div className="pl" style={{ flex: 1 }}>
                {player.name}
              </div>
              <div className="sc" style={{ width: "140px", textAlign: "right" }}>
                {player.score.toLocaleString("es-ES")}
              </div>
              <div className="dt" style={{ width: "100px", textAlign: "right" }}>
                {player.date}
              </div>
            </div>
          ))}
        </div>

        {/* Return Button */}
        <div style={{ textAlign: "center", marginTop: "56px", marginBottom: "40px" }}>
          <Link href="/sala" className="btn lg">
            ← VOLVER A JUGAR
          </Link>
        </div>
      </div>
    </div>
  );
}
