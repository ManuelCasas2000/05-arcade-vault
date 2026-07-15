"use client";

import { recentScores, topPlayers } from "@/app/data/leaderboard";

export function ActivitySection() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-transparent via-slate-900/40 to-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-cyan mb-4">
            ACTIVIDAD EN VIVO
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent mx-auto opacity-60"></div>
        </div>

        {/* Activity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Scores Card */}
          <div className="border border-neon-cyan/30 bg-slate-950/60 hover:border-neon-cyan/60 transition-all duration-300">
            <div className="p-8 border-b border-neon-cyan/20">
              <h3 className="text-2xl font-bold text-neon-cyan font-pixel uppercase tracking-wide">
                Últimas Puntuaciones
              </h3>
              <p className="text-sm text-gray-400 mt-1">En tiempo real</p>
            </div>

            <div className="p-8 space-y-3 max-h-96 overflow-y-auto">
              {recentScores.map((score, index) => {
                const colorClass = {
                  cyan: "text-neon-cyan",
                  magenta: "text-neon-magenta",
                  yellow: "text-neon-yellow",
                  green: "text-neon-green",
                }[score.color];

                return (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-slate-900/40 hover:bg-slate-900/70 transition-colors border-l-2 border-transparent hover:border-neon-cyan/50"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold font-pixel text-sm ${colorClass}`}>
                          ●
                        </span>
                        <span className="text-white font-pixel uppercase text-sm">
                          {score.player}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {score.game} · {score.time}
                      </div>
                    </div>
                    <div className="ml-4 text-right">
                      <div className={`font-bold font-pixel ${colorClass}`}>
                        {score.score.toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Players Card */}
          <div className="border border-neon-magenta/30 bg-slate-950/60 hover:border-neon-magenta/60 transition-all duration-300">
            <div className="p-8 border-b border-neon-magenta/20">
              <h3 className="text-2xl font-bold text-neon-magenta font-pixel uppercase tracking-wide">
                Top Jugadores Hoy
              </h3>
              <p className="text-sm text-gray-400 mt-1">Ranking global</p>
            </div>

            <div className="p-8">
              <div className="space-y-2">
                {/* Header */}
                <div className="grid grid-cols-12 gap-4 pb-4 border-b border-neon-magenta/20 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <div className="col-span-1">Rank</div>
                  <div className="col-span-7">Jugador</div>
                  <div className="col-span-4 text-right">Puntuación</div>
                </div>

                {/* Rows */}
                {topPlayers.map((player, index) => {
                  const medals = ["🥇", "🥈", "🥉"];
                  const medal = index < 3 ? medals[index] : `#${index + 1}`;
                  const colorClass =
                    index === 0
                      ? "text-neon-yellow"
                      : index === 1
                        ? "text-gray-400"
                        : index === 2
                          ? "text-orange-600"
                          : "text-gray-500";

                  return (
                    <div
                      key={player.rank}
                      className="grid grid-cols-12 gap-4 py-3 px-3 items-center hover:bg-slate-900/40 transition-colors rounded border border-transparent hover:border-neon-magenta/20"
                    >
                      <div className={`col-span-1 font-bold text-lg ${colorClass}`}>
                        {medal}
                      </div>
                      <div className="col-span-7">
                        <p className="text-white font-pixel uppercase text-sm font-bold">
                          {player.player}
                        </p>
                      </div>
                      <div className="col-span-4 text-right">
                        <p className="text-neon-magenta font-bold font-pixel">
                          {player.score.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
