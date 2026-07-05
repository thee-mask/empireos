"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Trade = {
  pair: string;
  direction: string;
  entry_price: number;
  stop_loss: number;
  take_profit: number;
  lot_size: number;
  risk_percent: number;
  result: string;
  profit_loss: number;
  rr_ratio: number;
  emotion: string;
  notes: string;
};

export default function EditTradePage() {
  const router = useRouter();
  const params = useParams();

  const [loading, setLoading] = useState(true);

  const [trade, setTrade] = useState<Trade>({
    pair: "",
    direction: "Buy",
    entry_price: 0,
    stop_loss: 0,
    take_profit: 0,
    lot_size: 0,
    risk_percent: 1,
    result: "Win",
    profit_loss: 0,
    rr_ratio: 0,
    emotion: "",
    notes: "",
  });

  useEffect(() => {
    async function loadTrade() {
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
        .eq("id", params.id)
        .eq("user_id", session.user.id)
        .single();

      if (error) {
        alert("Trade not found.");
        router.push("/trades");
        return;
      }

      setTrade({
        pair: data.pair ?? "",
        direction: data.direction ?? "Buy",
        entry_price: data.entry_price ?? 0,
        stop_loss: data.stop_loss ?? 0,
        take_profit: data.take_profit ?? 0,
        lot_size: data.lot_size ?? 0,
        risk_percent: data.risk_percent ?? 1,
        result: data.result ?? "Win",
        profit_loss: data.profit_loss ?? 0,
        rr_ratio: data.rr_ratio ?? 0,
        emotion: data.emotion ?? "",
        notes: data.notes ?? "",
      });

      setLoading(false);
    }

    loadTrade();
  }, [params.id, router]);

  async function updateTrade(e: React.FormEvent) {
    e.preventDefault();

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      router.push("/login");
      return;
    }

    const { error } = await supabase
      .from("trades")
      .update(trade)
      .eq("id", params.id)
      .eq("user_id", session.user.id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Trade updated successfully!");
    router.push("/trades");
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
      <div className="max-w-3xl mx-auto bg-gray-900 rounded-xl p-8">
        <h1 className="text-4xl font-bold text-emerald-400 mb-8">
          Edit Trade
        </h1>

        <form onSubmit={updateTrade} className="space-y-5">
          <input
            className="w-full p-3 rounded bg-gray-800"
            value={trade.pair}
            onChange={(e) =>
              setTrade({ ...trade, pair: e.target.value })
            }
          />

          <select
            className="w-full p-3 rounded bg-gray-800"
            value={trade.direction}
            onChange={(e) =>
              setTrade({ ...trade, direction: e.target.value })
            }
          >
            <option>Buy</option>
            <option>Sell</option>
          </select>

          <input
            type="number"
            className="w-full p-3 rounded bg-gray-800"
            value={trade.entry_price}
            onChange={(e) =>
              setTrade({
                ...trade,
                entry_price: Number(e.target.value),
              })
            }
          />

          <input
            type="number"
            className="w-full p-3 rounded bg-gray-800"
            value={trade.stop_loss}
            onChange={(e) =>
              setTrade({
                ...trade,
                stop_loss: Number(e.target.value),
              })
            }
          />

          <input
            type="number"
            className="w-full p-3 rounded bg-gray-800"
            value={trade.take_profit}
            onChange={(e) =>
              setTrade({
                ...trade,
                take_profit: Number(e.target.value),
              })
            }
          />

          <input
            type="number"
            className="w-full p-3 rounded bg-gray-800"
            value={trade.lot_size}
            onChange={(e) =>
              setTrade({
                ...trade,
                lot_size: Number(e.target.value),
              })
            }
          />

          <input
            type="number"
            className="w-full p-3 rounded bg-gray-800"
            value={trade.risk_percent}
            onChange={(e) =>
              setTrade({
                ...trade,
                risk_percent: Number(e.target.value),
              })
            }
          />

          <select
            className="w-full p-3 rounded bg-gray-800"
            value={trade.result}
            onChange={(e) =>
              setTrade({
                ...trade,
                result: e.target.value,
              })
            }
          >
            <option>Win</option>
            <option>Loss</option>
            <option>Break Even</option>
          </select>

          <input
            type="number"
            className="w-full p-3 rounded bg-gray-800"
            value={trade.profit_loss}
            onChange={(e) =>
              setTrade({
                ...trade,
                profit_loss: Number(e.target.value),
              })
            }
          />

          <input
            type="number"
            className="w-full p-3 rounded bg-gray-800"
            value={trade.rr_ratio}
            onChange={(e) =>
              setTrade({
                ...trade,
                rr_ratio: Number(e.target.value),
              })
            }
          />

          <input
            className="w-full p-3 rounded bg-gray-800"
            value={trade.emotion}
            onChange={(e) =>
              setTrade({
                ...trade,
                emotion: e.target.value,
              })
            }
          />

          <textarea
            rows={5}
            className="w-full p-3 rounded bg-gray-800"
            value={trade.notes}
            onChange={(e) =>
              setTrade({
                ...trade,
                notes: e.target.value,
              })
            }
          />

          <button className="w-full bg-emerald-500 hover:bg-emerald-600 py-3 rounded-lg font-semibold">
            Update Trade
          </button>
        </form>
      </div>
    </main>
  );
}