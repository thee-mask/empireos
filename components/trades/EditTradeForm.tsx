"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";
import { updateTrade } from "@/lib/trades";

import type { Trade } from "@/types/trade";

import TradeFormFields from "./TradeFormFields";

type Props = {
  trade: Trade;
};

export default function EditTradeForm({ trade }: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<
  Omit<Trade, "id" | "user_id" | "created_at">
>({
  pair: trade.pair ?? "",
  direction: trade.direction ?? "Buy",

  entry_price: trade.entry_price ?? 0,
  stop_loss: trade.stop_loss ?? 0,
  take_profit: trade.take_profit ?? 0,

  lot_size: trade.lot_size ?? 0,
  risk_percent: trade.risk_percent ?? 1,

  result: trade.result ?? "Win",

  profit_loss: trade.profit_loss ?? 0,

  rr_ratio: trade.rr_ratio ?? 0,

  notes: trade.notes ?? "",

  emotion: trade.emotion ?? "",
});

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      await updateTrade(
        trade.id,
        session.user.id,
        formData
      );

      router.push("/trades");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to update trade.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-6xl mx-auto bg-gray-900 rounded-xl p-8"
    >
      <TradeFormFields
        formData={formData}
        setFormData={setFormData}
      />

      <div className="flex justify-end gap-4 mt-10">
        <button
          type="button"
          onClick={() => router.push("/trades")}
          className="px-6 py-3 rounded-lg bg-gray-700 hover:bg-gray-600"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}