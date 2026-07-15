interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const features: Feature[] = [
  {
    id: "classic",
    title: "Juegos Clásicos",
    description: "Los mejores títulos de los 80s y 90s. Pac-Man, Space Invaders, Donkey Kong y más.",
    icon: (
      <svg viewBox="0 0 64 64" className="w-16 h-16">
        <rect x="8" y="8" width="48" height="48" fill="none" stroke="#00f5ff" strokeWidth="2" />
        <circle cx="24" cy="24" r="4" fill="#00f5ff" />
        <rect x="36" y="20" width="8" height="8" fill="#ff006e" />
        <rect x="20" y="40" width="24" height="2" fill="#f5ff00" />
      </svg>
    ),
  },
  {
    id: "free",
    title: "100% Gratis",
    description: "Sin suscripciones, sin anuncios, sin pagos ocultos. Juega cuanto quieras.",
    icon: (
      <svg viewBox="0 0 64 64" className="w-16 h-16">
        <circle cx="32" cy="32" r="24" fill="none" stroke="#39ff14" strokeWidth="2" />
        <path d="M32 16v32M20 28h24" stroke="#39ff14" strokeWidth="2" />
        <circle cx="32" cy="32" r="6" fill="#39ff14" opacity="0.3" />
      </svg>
    ),
  },
  {
    id: "ladder",
    title: "Ladder Boards",
    description: "Compite globalmente. Sube en el ranking y demuestra tu destreza arcade.",
    icon: (
      <svg viewBox="0 0 64 64" className="w-16 h-16">
        <rect x="12" y="40" width="40" height="2" fill="#f5ff00" />
        <rect x="14" y="32" width="36" height="2" fill="#f5ff00" />
        <rect x="16" y="24" width="32" height="2" fill="#f5ff00" />
        <rect x="18" y="16" width="28" height="2" fill="#f5ff00" />
        <circle cx="48" cy="14" r="3" fill="#ff006e" />
        <circle cx="38" cy="22" r="3" fill="#00f5ff" />
        <circle cx="28" cy="30" r="3" fill="#39ff14" />
      </svg>
    ),
  },
  {
    id: "growing",
    title: "Siempre Creciendo",
    description: "Nuevos juegos, desafíos diarios y eventos especiales cada semana.",
    icon: (
      <svg viewBox="0 0 64 64" className="w-16 h-16">
        <polyline
          points="12,48 24,32 36,40 52,16"
          fill="none"
          stroke="#00f5ff"
          strokeWidth="2"
        />
        <rect x="48" y="12" width="8" height="8" fill="#00f5ff" opacity="0.4" />
        <circle cx="24" cy="32" r="3" fill="#ff006e" />
        <circle cx="36" cy="40" r="3" fill="#f5ff00" />
      </svg>
    ),
  },
];

export function FeaturesSection() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-magenta mb-4">
            POR QUÉ ARCADE VAULT
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-yellow via-neon-cyan to-transparent mx-auto opacity-60"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group relative p-8 border border-neon-cyan/30 bg-slate-950/50 hover:bg-slate-950/80 transition-all duration-300 hover:border-neon-cyan/80 hover:shadow-[0_0_20px_rgba(0,245,255,0.3)]"
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-neon-magenta opacity-0 group-hover:opacity-100 transition-opacity"></div>

              {/* Icon */}
              <div className="mb-6 text-neon-cyan group-hover:text-neon-magenta transition-colors">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3 font-pixel uppercase tracking-wide">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-300 leading-relaxed">
                {feature.description}
              </p>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity rounded bg-gradient-to-r from-neon-cyan/5 to-transparent"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
