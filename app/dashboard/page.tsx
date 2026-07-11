"use client";

import PremiumSidebar from "@/components/layout/PremiumSidebar";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-[#020617] text-white">
      <PremiumSidebar />

      <main className="flex-1 p-10 overflow-y-auto">
        <h1 className="text-5xl font-bold text-emerald-400">
          Trading Command Center
        </h1>

        <p className="text-slate-400 mt-3 text-lg">
          Welcome to EmpireOS 🚀
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <div className="bg-[#0F172A] rounded-2xl p-6 border border-slate-800">
            <p className="text-slate-400">Total Trades</p>
            <h2 className="text-3xl font-bold mt-2">0</h2>
          </div>

          <div className="bg-[#0F172A] rounded-2xl p-6 border border-slate-800">
            <p className="text-slate-400">Win Rate</p>
            <h2 className="text-3xl font-bold mt-2">0%</h2>
          </div>

          <div className="bg-[#0F172A] rounded-2xl p-6 border border-slate-800">
            <p className="text-slate-400">Profit/Loss</p>
            <h2 className="text-3xl font-bold mt-2">$0</h2>
          </div>

          <div className="bg-[#0F172A] rounded-2xl p-6 border border-slate-800">
            <p className="text-slate-400">Self Mastery</p>
            <h2 className="text-3xl font-bold mt-2">0%</h2>
          </div>
        </div>
      </main>
    </div>
  );
}