"use client";

import Link from "next/link";
import { LayoutDashboard, PlusCircle, BarChart3, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-900 border-r border-gray-800 p-6">

      <h1 className="text-3xl font-bold text-emerald-400 mb-10">
        EmpireOS
      </h1>

      <nav className="space-y-4">

        <Link
          href="/dashboard"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400"
        >
          <LayoutDashboard size={22} />
          Dashboard
        </Link>

        <Link
          href="/add-trade"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400"
        >
          <PlusCircle size={22} />
          Add Trade
        </Link>

        <Link
          href="/analytics"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400"
        >
          <BarChart3 size={22} />
          Analytics
        </Link>

        <Link
          href="/settings"
          className="flex items-center gap-3 text-gray-300 hover:text-emerald-400"
        >
          <Settings size={22} />
          Settings
        </Link>

      </nav>
    </aside>
  );
}