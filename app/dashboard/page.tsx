"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";
import { getTrades } from "@/lib/trades";

import type { Trade } from "@/types/trade";

import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import StatsCards from "@/components/dashboard/StatsCards";
import RecentTrades from "@/components/dashboard/RecentTrades";

type UserData = {
  fullName: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const [totalTrades, setTotalTrades] = useState(0);
  const [winRate, setWinRate] = useState(0);
  const [profitLoss, setProfitLoss] = useState(0);
  const [currentStreak] = useState(0);

  const [recentTrades, setRecentTrades] = useState<Trade[]>([]);

  useEffect(() => {
    async function loadDashboard() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      setUser({
        fullName:
          session.user.user_metadata?.full_name ?? "Trader",
      });

      try {
        const trades = await getTrades(session.user.id);

        setRecentTrades(trades.slice(0, 5));

        setTotalTrades(trades.length);

        const wins = trades.filter(
          (trade) => trade.result === "Win"
        ).length;

        const rate =
          trades.length > 0
            ? Math.round((wins / trades.length) * 100)
            : 0;

        setWinRate(rate);

        const totalProfit = trades.reduce(
          (sum, trade) => sum + Number(trade.profit_loss ?? 0),
          0
        );

        setProfitLoss(totalProfit);
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-950 text-white text-2xl">
        Loading...
      </main>
    );
  }

  return (
    <div className="flex bg-gray-950 min-h-screen text-white">
      <Sidebar />

      <main className="flex-1 p-10">
        <Header fullName={user?.fullName ?? ""} />

        <StatsCards
          totalTrades={totalTrades}
          winRate={winRate}
          profitLoss={profitLoss}
          currentStreak={currentStreak}
        />

        <RecentTrades trades={recentTrades} />
      </main>
    </div>
  );
}