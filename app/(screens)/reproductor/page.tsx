import Link from "next/link";

export default function ReproductorPage() {
  return (
    <div className="flex-1 bg-black text-white flex flex-col">
      {/* Header / Score Bar */}
      <div className="bg-gray-900 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-yellow-400 font-bold text-lg">Arkanoid Classic</h2>
          <p className="text-gray-400 text-sm">Arcade Classic Gameplay</p>
        </div>
        <div className="text-right">
          <p className="text-gray-400 text-sm">Puntuación</p>
          <p className="text-yellow-400 font-bold text-2xl">2,450</p>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Game Canvas Simulation */}
        <div className="w-full max-w-3xl aspect-video bg-gradient-to-b from-gray-900 via-blue-900 to-black rounded-lg border-4 border-yellow-400 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-12 left-0 right-0 flex justify-center gap-12 text-4xl opacity-20">
            <span>🎮</span>
            <span>⭐</span>
            <span>🎮</span>
          </div>

          {/* Game Message */}
          <div className="text-center z-10">
            <h3 className="text-4xl font-bold text-yellow-400 mb-4 drop-shadow-lg">
              JUGANDO
            </h3>
            <p className="text-gray-300 text-lg mb-8">Usa las flechas del teclado para moverte</p>

            {/* Simulated Game Elements */}
            <div className="space-y-4 mb-8">
              <div className="text-yellow-400 text-6xl drop-shadow-lg">━━━━━━</div>
              <div className="text-white text-8xl drop-shadow-lg">⚪</div>
              <div className="text-yellow-400 text-6xl drop-shadow-lg">━━━━━━</div>
            </div>

            <p className="text-gray-400 text-sm">
              Fase 1 de 5 | Vidas: ❤️ ❤️ ❤️
            </p>
          </div>

          {/* Corner Decorations */}
          <div className="absolute bottom-4 right-4 text-gray-600">ARCADE</div>
          <div className="absolute top-4 left-4 text-gray-600">1UP</div>
        </div>

        {/* Controls Info */}
        <div className="mt-8 bg-gray-800 rounded-lg p-6 max-w-3xl w-full">
          <h3 className="text-yellow-400 font-bold mb-4">Controles del Juego</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-2">Mover Izquierda</p>
              <p className="font-bold">← A</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-2">Mover Derecha</p>
              <p className="font-bold">→ D</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-2">Disparar</p>
              <p className="font-bold">SPACE</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-2">Pausa</p>
              <p className="font-bold">P</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Actions */}
      <div className="bg-gray-900 border-t border-gray-700 px-6 py-4 flex items-center justify-between">
        <div className="text-gray-400 text-sm">
          Tiempo: 2:35 | Nivel: 1/5
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition">
            ⏸️ Pausar
          </button>
          <Link
            href="/sala"
            className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            🚪 Salir
          </Link>
        </div>
      </div>
    </div>
  );
}
