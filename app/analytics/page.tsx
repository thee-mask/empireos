"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";
import { getAnalytics } from "@/lib/analytics";

import Sidebar from "@/components/dashboard/Sidebar";
import AnalyticsCards from "@/components/analytics/AnalyticsCards";
import WinLossChart from "@/components/analytics/WinLossChart";

export default function AnalyticsPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [analytics, setAnalytics] = useState({
    totalTrades: 0,
    wins: 0,
    losses: 0,
    breakEven: 0,
    winRate: 0,
    totalProfit: 0,
    averageProfit: 0,
    bestTrade: 0,
    worstTrade: 0,
  });

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session) {
          router.push("/login");
          return;
        }

        const data = await getAnalytics(session.user.id);

        setAnalytics({
          totalTrades: data.totalTrades,
          wins: data.wins,
          losses: data.losses,
          breakEven: data.breakEven,
          winRate: data.winRate,
          totalProfit: data.totalProfit,
          averageProfit: data.averageProfit,
          bestTrade: data.bestTrade,
          worstTrade: data.worstTrade,
        });
      } catch (error) {
        console.error(error);
        alert("Failed to load analytics.");
      } finally {
        setLoading(false);
      }
    }

    loadAnalytics();
  }, [router]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-950 text-white text-2xl">
        Loading Analytics...
      </main>
    );
  }

  return (
    <div className="flex bg-gray-950 min-h-screen text-white">
      <Sidebar />

      <main className="flex-1 p-10">
        <h1 className="text-5xl font-bold text-emerald-400 mb-10">
          Analytics
        </h1>

        <AnalyticsCards
          totalTrades={analytics.totalTrades}
          winRate={analytics.winRate}
          totalProfit={analytics.totalProfit}
          averageProfit={analytics.averageProfit}
          bestTrade={analytics.bestTrade}
          worstTrade={analytics.worstTrade}
        />

        <WinLossChart
          wins={analytics.wins}
          losses={analytics.losses}
          breakEven={analytics.breakEven}
        />
      </main>
    </div>
  );
}