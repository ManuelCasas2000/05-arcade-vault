import Link from "next/link";

export default function Home() {
  return (
    <div className="flex-1 flex items-center justify-center bg-gradient-to-b from-gray-900 to-black text-white px-6 py-20">
      <div className="max-w-2xl text-center">
        {/* Title */}
        <h1 className="text-5xl font-bold mb-6 text-yellow-400">
          🎮 Bienvenido a Arcade Vault
        </h1>

        {/* Description */}
        <p className="text-xl text-gray-300 mb-4 leading-relaxed">
          La plataforma ultimate de juegos arcade clásicos con competición en tiempo real.
        </p>

        <p className="text-lg text-gray-400 mb-8 leading-relaxed">
          Accede a nuestra colección exclusiva de juegos clásicos, compite con otros jugadores
          y sube tu puntuación en las tablas de clasificación.
        </p>

        {/* Call to Action Button */}
        <Link
          href="/sala"
          className="inline-block px-8 py-4 bg-yellow-400 text-black font-bold text-lg rounded-lg hover:bg-yellow-300 transition transform hover:scale-105 shadow-lg"
        >
          Explorar Sala de Juegos →
        </Link>

        {/* Secondary Info */}
        <div className="mt-16 grid grid-cols-3 gap-8">
          <div className="p-4">
            <div className="text-3xl mb-2">🏆</div>
            <h3 className="font-semibold mb-1">Competir</h3>
            <p className="text-sm text-gray-400">Sube tu puntuación</p>
          </div>
          <div className="p-4">
            <div className="text-3xl mb-2">🎯</div>
            <h3 className="font-semibold mb-1">Jugar</h3>
            <p className="text-sm text-gray-400">Clásicos arcade</p>
          </div>
          <div className="p-4">
            <div className="text-3xl mb-2">⭐</div>
            <h3 className="font-semibold mb-1">Coleccionar</h3>
            <p className="text-sm text-gray-400">Construir biblioteca</p>
          </div>
        </div>
      </div>
    </div>
  );
}
