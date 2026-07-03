import {
  LayoutDashboard,
  CandlestickChart,
  Brain,
  BookOpen,
  BarChart3,
  Target,
  Crown,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-900 border-r border-gray-800 text-white p-6">

      <h1 className="text-3xl font-bold text-emerald-400">
        EmpireOS
      </h1>

      <p className="text-gray-400 mt-2 text-sm">
        Build Your Trading Empire
      </p>

      <nav className="mt-10 space-y-5">

        <div className="flex items-center gap-3 cursor-pointer hover:text-emerald-400">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-emerald-400">
          <CandlestickChart size={20} />
          <span>Trades</span>
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-emerald-400">
          <Target size={20} />
          <span>Setups</span>
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-emerald-400">
          <BookOpen size={20} />
          <span>Knowledge</span>
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-emerald-400">
          <Brain size={20} />
          <span>Psychology</span>
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-emerald-400">
          <BarChart3 size={20} />
          <span>Analytics</span>
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-emerald-400">
          <Crown size={20} />
          <span>The Emperor</span>
        </div>

      </nav>

    </aside>
  );
}