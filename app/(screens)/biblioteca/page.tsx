import Link from "next/link";
import { currentUser } from "@/app/data";
import { GameCover } from "@/app/components/GameCover";

export default function BibliotecaPage() {
  const userLibrary = currentUser.library;

  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-yellow-400">Mi Biblioteca</h1>
          <p className="text-gray-300">Mis juegos favoritos ({userLibrary.length})</p>
        </div>

        {/* User Info Card */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8 flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full flex items-center justify-center text-3xl">
            👤
          </div>
          <div>
            <h2 className="text-2xl font-bold text-yellow-400">{currentUser.name}</h2>
            <p className="text-gray-400">ID: {currentUser.id}</p>
          </div>
        </div>

        {/* Games Grid */}
        {userLibrary.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userLibrary.map((game) => (
              <Link
                key={game.id}
                href={`/detalle/${game.id}`}
                className="group bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition transform hover:scale-105 shadow-lg cursor-pointer"
              >
                {/* Card Image */}
                <GameCover gameId={game.id} gameName={game.name} />

                {/* Card Content */}
                <div className="p-4">
                  {/* Title */}
                  <h2 className="text-xl font-bold mb-2 text-yellow-400 group-hover:text-yellow-300 transition">
                    {game.name}
                  </h2>

                  {/* Description */}
                  <p className="text-sm text-gray-300 mb-3 line-clamp-2">
                    {game.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-gray-700 px-3 py-1 rounded text-gray-200">
                      {game.category}
                    </span>
                    <span className="text-yellow-400 font-semibold">⭐ {game.rating}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-gray-800 rounded-lg p-12 text-center">
            <p className="text-gray-400 text-lg mb-4">Tu biblioteca está vacía</p>
            <p className="text-gray-500 mb-6">Ve a la sala de juegos para añadir juegos a tu colección</p>
            <Link
              href="/sala"
              className="inline-block px-6 py-3 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-300 transition"
            >
              Explorar Sala de Juegos
            </Link>
          </div>
        )}

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">Juegos en Biblioteca</p>
            <p className="text-3xl font-bold text-yellow-400">{userLibrary.length}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">Rating Promedio</p>
            <p className="text-3xl font-bold text-yellow-400">
              {userLibrary.length > 0
                ? (userLibrary.reduce((sum, g) => sum + g.rating, 0) / userLibrary.length).toFixed(1)
                : "—"}
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">Tiempo Total</p>
            <p className="text-3xl font-bold text-yellow-400">0h</p>
          </div>
        </div>
      </div>
    </div>
  );
}
