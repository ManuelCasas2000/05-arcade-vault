import Link from "next/link";

export function Nav() {
  return (
    <nav className="bg-gray-900 text-white py-4 px-6 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo / Brand */}
        <Link href="/" className="text-2xl font-bold text-yellow-400 hover:text-yellow-300 transition">
          🎮 Arcade Vault
        </Link>

        {/* Navigation Links */}
        <ul className="flex gap-6 items-center">
          <li>
            <Link href="/" className="hover:text-yellow-400 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/sala" className="hover:text-yellow-400 transition">
              Sala
            </Link>
          </li>
          <li>
            <Link href="/biblioteca" className="hover:text-yellow-400 transition">
              Biblioteca
            </Link>
          </li>
          <li>
            <Link href="/salon" className="hover:text-yellow-400 transition">
              Salón
            </Link>
          </li>
          <li>
            <Link href="/auth" className="hover:text-yellow-400 transition">
              Login
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
