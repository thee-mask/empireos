"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { supabase } from "@/lib/supabase";
import { deleteTrade } from "@/lib/trades";

import type { Trade } from "@/types/trade";

export default function TradesPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [trades, setTrades] = useState<Trade[]>([]);

  useEffect(() => {
    async function loadTrades() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("trades")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
      } else {
        setTrades(data as Trade[]);
      }

      setLoading(false);
    }

    loadTrades();
  }, [router]);

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this trade?"
    );

    if (!confirmed) return;

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) return;

    try {
      await deleteTrade(id, session.user.id);

      setTrades((prev) =>
        prev.filter((trade) => trade.id !== id)
      );
    } catch (error) {
      console.error(error);
      alert("Failed to delete trade.");
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-950 text-white text-2xl">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-5xl font-bold text-emerald-400">
          Trade History
        </h1>

        <Link
          href="/dashboard"
          className="bg-emerald-500 hover:bg-emerald-600 px-5 py-3 rounded-lg"
        >
          Dashboard
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-800">
        <table className="w-full">
          <thead className="bg-gray-900">
            <tr>
              <th className="p-4 text-left">Pair</th>
              <th className="p-4 text-left">Direction</th>
              <th className="p-4 text-left">Result</th>
              <th className="p-4 text-left">Profit/Loss</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {trades.map((trade) => (
              <tr
                key={trade.id}
                className="border-t border-gray-800"
              >
                <td className="p-4">{trade.pair}</td>

                <td className="p-4">{trade.direction}</td>

                <td className="p-4">{trade.result}</td>

                <td className="p-4">{trade.profit_loss}</td>

                <td className="p-4">
                  {new Date(
                    trade.created_at
                  ).toLocaleDateString()}
                </td>

                <td className="p-4 flex gap-3">
                  <Link
                    href={`/trades/edit/${trade.id}`}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(trade.id)}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}