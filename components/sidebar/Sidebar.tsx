import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-6 border-r border-gray-800">
      <h1 className="text-3xl font-bold text-emerald-400">
        EmpireOS
      </h1>

      <p className="text-gray-400 text-sm mt-2">
        Build Your Trading Empire
      </p>

      <nav className="mt-10 space-y-4">

        <Link
          href="/"
          className="block hover:text-emerald-400"
        >
          🏠 Dashboard
        </Link>

        <Link
          href="/trade/1023"
          className="block hover:text-emerald-400"
        >
          📈 Trades
        </Link>

        <Link
          href="/login"
          className="block hover:text-emerald-400"
        >
          🔑 Login
        </Link>

        <Link
          href="/register"
          className="block hover:text-emerald-400"
        >
          📝 Register
        </Link>

        <p className="hover:text-emerald-400 cursor-pointer">
          🎯 Setups
        </p>

        <p className="hover:text-emerald-400 cursor-pointer">
          📚 Knowledge
        </p>

        <p className="hover:text-emerald-400 cursor-pointer">
          🧠 Psychology
        </p>

        <p className="hover:text-emerald-400 cursor-pointer">
          📊 Analytics
        </p>

      </nav>
    </aside>
  );
}