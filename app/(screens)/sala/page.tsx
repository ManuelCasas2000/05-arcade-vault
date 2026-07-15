"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { games } from "@/app/data";
import { GameCover } from "@/app/components/GameCover";

const CATEGORIES = ["TODOS", "Arcade", "Puzzle", "Shooter", "Versus"];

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
    <div className="av-main">
      <section className="av-hero">
        <h1>
          <span style={{ color: "var(--yellow)", fontSize: "0.6em" }}>ARCADE VAULT</span>
          <br />
          <span style={{ color: "var(--yellow)" }}>INSERTA UNA MONEDA</span>
          <br />
          <span style={{ color: "var(--cyan)" }}>PARA JUGAR</span>
        </h1>
        <div className="av-sub pixel" style={{ color: "var(--yellow)" }}>
          ▸ SELECCIONA UN JUEGO<span className="blink">_</span>
        </div>
      </section>

      {/* Search + Filters */}
      <div className="av-filters">
          <div className="av-search">
            <span className="ico">⌕</span>
            <input
              type="text"
              placeholder="Buscar un juego…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Category Chips */}
        <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 32px 28px" }}>
          <div className="av-chips">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`chip ${selectedCategory === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Games Grid */}
        {filteredGames.length > 0 ? (
          <div className="av-grid">
            {filteredGames.map((game) => (
              <Link
                key={game.id}
                href={`/detalle/${game.id}`}
                className="card"
              >
                <div className="cover">
                  <GameCover gameId={game.id} />
                  <div className="label">{game.category}</div>
                </div>
                <div className="meta">
                  <div className="title">{game.name}</div>
                  <div className="desc">{game.description}</div>
                  <div className="row">
                    <div className="score-badge">
                      <span>RATING</span>
                      <b>{game.rating}</b>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "60px 20px", maxWidth: "1320px", margin: "0 auto" }}>
            <p className="neon-magenta pixel" style={{ fontSize: "16px", marginBottom: "12px" }}>
              NO HAY RESULTADOS
            </p>
            <p style={{ color: "var(--ink-dim)" }}>Intenta otra búsqueda o categoría.</p>
          </div>
        )}

      {/* Bottom Actions */}
      <div style={{ maxWidth: "1320px", margin: "40px auto 80px", padding: "0 32px", textAlign: "center" }}>
        <Link href="/salon" className="btn lg">
          🏆 SALÓN DE LA FAMA
        </Link>
      </div>
    </div>
  );
}
