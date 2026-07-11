"use client";

import PremiumSidebar from "@/components/layout/PremiumSidebar";

export default function TradesPage() {
  return (
    <div className="flex min-h-screen bg-[#020617] text-white">
      <PremiumSidebar />

      <main className="flex-1 p-10">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold">
            Trade Journal
          </h1>

          <p className="text-slate-400 mt-2">
            Automatically imported trades from your connected brokers.
          </p>
        </div>

        {/* Stats */}
        <div className="grid lg:grid-cols-4 gap-6 mb-10">

          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6">
            <p className="text-slate-400">Today's Trades</p>
            <h2 className="text-4xl font-bold text-cyan-400 mt-3">
              0
            </h2>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6">
            <p className="text-slate-400">Winning Trades</p>
            <h2 className="text-4xl font-bold text-emerald-400 mt-3">
              0
            </h2>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6">
            <p className="text-slate-400">Losing Trades</p>
            <h2 className="text-4xl font-bold text-red-400 mt-3">
              0
            </h2>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6">
            <p className="text-slate-400">Profit / Loss</p>
            <h2 className="text-4xl font-bold text-orange-400 mt-3">
              $0.00
            </h2>
          </div>

        </div>

        {/* Trade Table */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8">

          <h2 className="text-2xl font-bold mb-6">
            Recent Trades
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="text-left text-slate-400 border-b border-slate-800">
                  <th className="pb-4">Pair</th>
                  <th className="pb-4">Direction</th>
                  <th className="pb-4">Profit</th>
                  <th className="pb-4">R:R</th>
                  <th className="pb-4">Status</th>
                  <th className="pb-4">Date</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-16 text-slate-500"
                  >
                    No trades imported yet.
                    <br />
                    Connect your MT5 account to begin automatic syncing.
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </main>
    </div>
  );
}