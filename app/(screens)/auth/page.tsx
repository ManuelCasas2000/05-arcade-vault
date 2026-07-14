import Link from "next/link";

export default function AuthPage() {
  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-yellow-400 mb-2">🎮 Arcade Vault</h1>
          <p className="text-gray-400">Inicia sesión para competir</p>
        </div>

        {/* Login Form */}
        <div className="bg-gray-800 rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-white">Iniciar Sesión</h2>

          {/* Email Field */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="tu@email.com"
              className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:border-yellow-400 transition"
              disabled
            />
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:border-yellow-400 transition"
              disabled
            />
          </div>

          {/* Remember Me */}
          <div className="flex items-center mb-6">
            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 rounded accent-yellow-400"
              disabled
            />
            <label htmlFor="remember" className="ml-2 text-sm text-gray-400">
              Recuérdame
            </label>
          </div>

          {/* Login Button */}
          <button
            className="w-full px-4 py-3 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-300 transition mb-4 cursor-not-allowed opacity-60"
            disabled
          >
            Iniciar Sesión
          </button>

          {/* Divider */}
          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-800 text-gray-400">o</span>
            </div>
          </div>

          {/* Sign Up Button */}
          <button
            className="w-full px-4 py-3 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600 transition cursor-not-allowed opacity-60"
            disabled
          >
            Crear Cuenta
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-gray-800 rounded-lg p-4 text-center text-sm text-gray-400">
          <p className="mb-2">📝 Esta es una pantalla placeholder</p>
          <p>La autenticación real se implementará en futuras versiones.</p>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-gray-400 hover:text-yellow-400 transition text-sm"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
