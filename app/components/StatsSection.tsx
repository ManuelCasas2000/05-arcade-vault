import { stats } from "@/app/data/activity";

export function StatsSection() {
  return (
    <section className="relative py-24 px-6 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-magenta/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Grid of Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative"
              style={{
                animation: `fadeIn 0.6s ease-out ${0.2 * (index + 1)}s backwards`,
              }}
            >
              {/* Card with border glow */}
              <div className="relative p-12 border-2 border-neon-cyan/40 bg-gradient-to-br from-slate-900/80 to-slate-950/80 hover:border-neon-cyan/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,245,255,0.3)]">
                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-neon-magenta opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-neon-yellow opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neon-green opacity-0 group-hover:opacity-100 transition-opacity"></div>

                {/* Content */}
                <div className="text-center">
                  {/* Main Number */}
                  <div
                    className={`text-6xl md:text-7xl font-bold font-pixel mb-2 transition-all duration-300 ${
                      index === 0
                        ? "text-neon-cyan group-hover:text-neon-magenta"
                        : index === 1
                          ? "text-neon-yellow group-hover:text-neon-cyan"
                          : "text-neon-green group-hover:text-neon-yellow"
                    }`}
                    style={{
                      textShadow: `0 0 20px ${
                        index === 0
                          ? "rgba(0,245,255,0.5)"
                          : index === 1
                            ? "rgba(245,255,0,0.5)"
                            : "rgba(57,255,20,0.5)"
                      }`,
                    }}
                  >
                    {stat.number}
                  </div>

                  {/* Label */}
                  <h3 className="text-lg md:text-xl font-bold text-white uppercase tracking-widest mb-2">
                    {stat.label}
                  </h3>

                  {/* Sublabel */}
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {stat.sublabel}
                  </p>

                  {/* Animated line */}
                  <div className="mt-6 h-1 bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent group-hover:via-neon-magenta/70 transition-all duration-300"></div>
                </div>

                {/* Hover glow overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity rounded bg-radial from-neon-cyan/10 via-transparent to-transparent"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom accent line */}
        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent"></div>
      </div>
    </section>
  );
}
