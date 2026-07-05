"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AddTradePage() {
  const router = useRouter();

  const [pair, setPair] = useState("");
  const [direction, setDirection] = useState("Buy");
  const [entryPrice, setEntryPrice] = useState("");
  const [stopLoss, setStopLoss] = useState("");
  const [takeProfit, setTakeProfit] = useState("");
  const [lotSize, setLotSize] = useState("");
  const [riskPercent, setRiskPercent] = useState("");
  const [result, setResult] = useState("Win");
  const [notes, setNotes] = useState("");
  const [emotion, setEmotion] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function saveTrade(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setMessage("Please login first.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("trades").insert({
      user_id: user.id,
      pair,
      direction,
      entry_price: Number(entryPrice),
      stop_loss: Number(stopLoss),
      take_profit: Number(takeProfit),
      lot_size: Number(lotSize),
      risk_percent: Number(riskPercent),
      result,
      notes,
      emotion,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage("Trade saved successfully!");

    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-950 flex justify-center items-center p-6">
      <form
        onSubmit={saveTrade}
        className="w-full max-w-xl bg-gray-900 p-8 rounded-2xl space-y-4"
      >
        <h1 className="text-3xl font-bold text-emerald-400">
          Add Trade
        </h1>

        <input
          placeholder="Pair (EURUSD)"
          value={pair}
          onChange={(e) => setPair(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        />

        <select
          value={direction}
          onChange={(e) => setDirection(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        >
          <option>Buy</option>
          <option>Sell</option>
        </select>

        <input
          placeholder="Entry Price"
          value={entryPrice}
          onChange={(e) => setEntryPrice(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        />

        <input
          placeholder="Stop Loss"
          value={stopLoss}
          onChange={(e) => setStopLoss(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        />

        <input
          placeholder="Take Profit"
          value={takeProfit}
          onChange={(e) => setTakeProfit(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        />

        <input
          placeholder="Lot Size"
          value={lotSize}
          onChange={(e) => setLotSize(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        />

        <input
          placeholder="Risk %"
          value={riskPercent}
          onChange={(e) => setRiskPercent(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        />

        <select
          value={result}
          onChange={(e) => setResult(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        >
          <option>Win</option>
          <option>Loss</option>
          <option>Break Even</option>
        </select>

        <textarea
          placeholder="Trade Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        />

        <input
          placeholder="Emotion (Calm, Fear, Greed...)"
          value={emotion}
          onChange={(e) => setEmotion(e.target.value)}
          className="w-full p-3 rounded bg-gray-800 text-white"
        />

        {message && (
          <div className="text-center text-emerald-400">
            {message}
          </div>
        )}

        <button
          className="w-full bg-emerald-500 p-3 rounded-lg text-white font-bold"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Trade"}
        </button>
      </form>
    </main>
  );
}