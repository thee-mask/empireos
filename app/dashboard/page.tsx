"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import StatsCards from "@/components/dashboard/StatsCards";

type UserData = {
  email: string;
  fullName: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const [totalTrades, setTotalTrades] = useState(0);
  const [winRate, setWinRate] = useState(0);
  const [tradesToday, setTradesToday] = useState(0);
  const [currentStreak] = useState(0);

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
        email: session.user.email ?? "",
        fullName: session.user.user_metadata?.full_name ?? "Trader",
      });

      const { data: trades } = await supabase
        .from("trades")
        .select("*")
        .eq("user_id", session.user.id);

      if (trades) {
        setTotalTrades(trades.length);

        const wins = trades.filter(
          (trade) => trade.result === "Win"
        ).length;

        const rate =
          trades.length > 0
            ? Math.round((wins / trades.length) * 100)
            : 0;

        setWinRate(rate);

        const today = new Date().toDateString();

        const todayTrades = trades.filter(
          (trade) =>
            new Date(trade.created_at).toDateString() === today
        );

        setTradesToday(todayTrades.length);
      }

      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        Loading...
      </main>
    );
  }

  return (
    <div className="flex bg-gray-950 min-h-screen text-white">
      <Sidebar />

      <main className="flex-1 p-10">
        <Header
          fullName={user?.fullName ?? ""}
          email={user?.email ?? ""}
        />

        <StatsCards
          totalTrades={totalTrades}
          winRate={winRate}
          tradesToday={tradesToday}
          currentStreak={currentStreak}
        />
      </main>
    </div>
  );
}