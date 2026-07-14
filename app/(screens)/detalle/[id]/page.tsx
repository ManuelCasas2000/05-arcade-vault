import Link from "next/link";
import { games } from "@/app/data";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DetallePage({ params }: PageProps) {
  const { id } = await params;
  const game = games.find((g) => g.id === id);

  if (!game) {
    return (
      <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white flex items-center justify-center px-6 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-yellow-400 mb-4">Juego no encontrado</h1>
          <p className="text-gray-300 mb-6">El juego que buscas no existe.</p>
          <Link
            href="/sala"
            className="inline-block px-6 py-3 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-300 transition"
          >
            Volver a la Sala
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link
          href="/sala"
          className="text-gray-300 hover:text-yellow-400 transition mb-8 inline-block"
        >
          ← Volver a la Sala
        </Link>

        {/* Game Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Image */}
          <div className="bg-gradient-to-br from-yellow-400 to-orange-600 rounded-lg h-96 flex items-center justify-center text-9xl">
            🎮
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            {/* Title */}
            <div>
              <h1 className="text-4xl font-bold text-yellow-400 mb-2">{game.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-400 text-lg">⭐ {game.rating}</span>
                <span className="bg-gray-700 px-3 py-1 rounded text-sm text-gray-200">
                  {game.category}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {game.description}
              </p>

              {/* Game Info */}
              <div className="space-y-3 mb-8">
                <div>
                  <p className="text-gray-400 text-sm">ID del Juego</p>
                  <p className="text-white font-mono">{game.id}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Categoría</p>
                  <p className="text-white">{game.category}</p>
                </div>
              </div>
            </div>

            {/* Play Button */}
            <Link
              href="/reproductor"
              className="px-8 py-4 bg-yellow-400 text-black font-bold text-lg rounded-lg hover:bg-yellow-300 transition transform hover:scale-105 shadow-lg w-full text-center"
            >
              🎮 Jugar Ahora
            </Link>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Cómo Jugar</h2>
          <p className="text-gray-300 leading-relaxed">
            Controla tu personaje, esquiva obstáculos y recolecta puntos. Usa el teclado
            para moverte y disparar. Intenta alcanzar el máximo puntaje posible.
          </p>
        </div>
      </div>
    </div>
  );
}
