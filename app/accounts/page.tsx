"use client";

import PremiumSidebar from "@/components/layout/PremiumSidebar";

export default function AccountsPage() {
  return (
    <div className="flex min-h-screen bg-[#020617] text-white">
      <PremiumSidebar />

      <main className="flex-1 p-10">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold">
            Trading Accounts
          </h1>

          <p className="text-slate-400 mt-2">
            Connect brokers and automatically import your trades.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Connected Accounts */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-slate-400 text-sm">
              Connected Accounts
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-cyan-400">
              0
            </h1>
          </div>

          {/* Total Equity */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-slate-400 text-sm">
              Total Equity
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-emerald-400">
              $0.00
            </h1>
          </div>

          {/* Broker Status */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-slate-400 text-sm">
              Broker Status
            </h2>

            <h1 className="text-2xl font-bold mt-5 text-orange-400">
              No Broker Connected
            </h1>
          </div>

        </div>

        {/* Connect Broker */}
        <div className="mt-10 bg-slate-900/60 border border-slate-800 rounded-3xl p-10 backdrop-blur-xl">

          <h2 className="text-3xl font-bold mb-3">
            Connect MT5 Account
          </h2>

          <p className="text-slate-400 mb-8">
            Connect multiple trading accounts and automatically import trades.
          </p>

          <button
            className="
              px-8
              py-4
              rounded-2xl
              bg-emerald-500
              hover:bg-emerald-400
              text-black
              font-bold
              transition-all
              duration-300
              hover:scale-105
              shadow-[0_0_30px_rgba(16,185,129,0.25)]
            "
          >
            + Connect Broker
          </button>
        </div>

      </main>
    </div>
  );
}