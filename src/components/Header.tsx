import Link from "next/link";

export default function Header() {
  return (
    <header className="flex justify-between items-center px-6 py-4 shadow bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300">
      {/* Logo + Judul */}
      <h1 className="text-2xl font-extrabold flex items-center gap-2">
        <span className="animate-bounce">💰</span>
        <Link href="/">
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent cursor-pointer">
            Tracking Money
          </span>
        </Link>
      </h1>

      {/* Menu Navigasi */}
      <nav className="flex gap-10 mr-5 text-lg font-medium">
        <Link
          href="/dashboard"
          className="hover:text-blue-600 transition-colors duration-300 flex items-center gap-1"
        >
          📊 Dashboard
        </Link>
        <Link
          href="/login"
          className="hover:text-indigo-600 transition-colors duration-300 flex items-center gap-1"
        >
          🔑 Login
        </Link>
      </nav>
    </header>
  );
}

