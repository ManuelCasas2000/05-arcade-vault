import Link from "next/link";

export function FinalCTASection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden bg-gradient-to-b from-slate-900 via-black to-slate-950">
      {/* Animated background grid */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg
          viewBox="0 0 1200 800"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00f5ff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#grid)" />
        </svg>
      </div>

      {/* Glow orbs */}
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-neon-magenta/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-neon-cyan/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center">
        {/* Main Title */}
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-magenta animate-fade-in drop-shadow-[0_0_30px_rgba(0,245,255,0.3)]">
          ¿LISTO PARA<br />JUGAR?
        </h2>

        {/* Subtitle */}
        <p className="text-lg md:text-2xl text-gray-300 mb-12 font-pixel uppercase tracking-widest animate-fade-in" style={{ animationDelay: "0.2s" }}>
          La aventura arcade te espera
        </p>

        {/* Accent line */}
        <div className="w-32 h-2 bg-gradient-to-r from-neon-yellow via-neon-cyan to-transparent mx-auto mb-12 opacity-60"></div>

        {/* CTA Button */}
        <Link
          href="/games"
          className="inline-flex items-center gap-3 px-16 py-6 bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-yellow text-black font-bold font-pixel text-lg md:text-2xl uppercase tracking-wider border-3 border-neon-cyan hover:border-neon-magenta transition-all duration-300 hover:shadow-[0_0_50px_rgba(0,245,255,0.5),0_0_30px_rgba(255,0,110,0.3)] hover:scale-110 transform animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          <span>INSERTAR MONEDA</span>
          <span className="text-2xl">▶</span>
        </Link>

        {/* Secondary message */}
        <p className="mt-12 text-sm md:text-base text-gray-400 uppercase tracking-widest font-pixel animate-fade-in" style={{ animationDelay: "0.6s" }}>
          Sin pagos. Sin límites. Solo diversión.
        </p>
      </div>

      {/* Animated bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neon-yellow to-transparent opacity-40"></div>
    </section>
  );
}
