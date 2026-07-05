"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  PlusCircle,
  History,
  BarChart3,
  Bot,
  Settings,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-900 border-r border-gray-800 p-6">
      <h1 className="text-3xl font-bold text-emerald-400 mb-10">
        EmpireOS
      </h1>

      <nav className="space-y-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition"
        >
          <LayoutDashboard size={22} />
          Dashboard
        </Link>

        <Link
          href="/trades"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition"
        >
          <History size={22} />
          Trade History
        </Link>

        <Link
          href="/add-trade"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition"
        >
          <PlusCircle size={22} />
          Add Trade
        </Link>

        <Link
          href="/analytics"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition"
        >
          <BarChart3 size={22} />
          Analytics
        </Link>

        <Link
          href="/ai-coach"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition"
        >
          <Bot size={22} />
          AI Coach
        </Link>

        <Link
          href="/settings"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition"
        >
          <Settings size={22} />
          Settings
        </Link>

        <Link
          href="/logout"
          className="flex items-center gap-3 text-red-400 hover:text-red-300 transition pt-6"
        >
          <LogOut size={22} />
          Logout
        </Link>
      </nav>
    </aside>
  );
}