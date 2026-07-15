import Link from "next/link";
import { games } from "@/app/data";

export function GamesPreviewSection() {
  const previewGames = games.slice(0, 6);

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-transparent via-slate-900/30 to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-magenta via-neon-yellow to-neon-cyan mb-4">
            JUEGOS DISPONIBLES
          </h2>
          <p className="text-gray-300 mb-6">
            Explora nuestra colección de clásicos arcade
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent mx-auto opacity-60"></div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {previewGames.map((game) => (
            <div
              key={game.id}
              className="group relative border border-neon-cyan/20 bg-gradient-to-b from-slate-900/60 to-slate-950/60 hover:border-neon-magenta/60 transition-all duration-300 overflow-hidden hover:shadow-[0_0_20px_rgba(255,0,110,0.2)]"
            >
              {/* Image Placeholder */}
              <div className="relative w-full h-48 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2 opacity-40">🎮</div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">
                      {game.category}
                    </p>
                  </div>
                </div>

                {/* Pixelated corner effect */}
                <div className="absolute top-0 right-0 w-1 h-1 bg-neon-yellow opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 w-1 h-1 bg-neon-magenta opacity-0 group-hover:opacity-100 transition-opacity"></div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-2 font-pixel uppercase tracking-wide group-hover:text-neon-cyan transition-colors line-clamp-2">
                  {game.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-300 mb-4 line-clamp-2 leading-relaxed">
                  {game.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={
                          i < Math.floor(game.rating)
                            ? "text-neon-yellow text-xs"
                            : "text-gray-600 text-xs"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">{game.rating}</span>
                </div>

                {/* CTA Button */}
                <Link
                  href={`/detalle/${game.id}`}
                  className="inline-block w-full py-2 px-4 text-center text-xs font-bold uppercase tracking-wider border border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10 hover:border-neon-cyan transition-all duration-200"
                >
                  Ver Detalles
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="flex justify-center">
          <Link
            href="/games"
            className="px-12 py-4 bg-gradient-to-r from-neon-cyan to-neon-green text-black font-bold font-pixel text-sm uppercase tracking-wider border-2 border-neon-cyan hover:shadow-[0_0_30px_rgba(0,245,255,0.4)] transition-all duration-200"
          >
            VER TODOS LOS JUEGOS
          </Link>
        </div>
      </div>
    </section>
  );
}
