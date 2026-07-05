"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";
import { getTrade } from "@/lib/trades";

import type { Trade } from "@/types/trade";

import EditTradeForm from "@/components/trades/EditTradeForm";

export default function EditTradePage() {
  const router = useRouter();
  const params = useParams();

  const [loading, setLoading] = useState(true);
  const [trade, setTrade] = useState<Trade | null>(null);

  useEffect(() => {
    async function loadTrade() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session) {
          router.push("/login");
          return;
        }

        if (!params.id || typeof params.id !== "string") {
          router.push("/trades");
          return;
        }

        const data = await getTrade(params.id, session.user.id);

        setTrade(data);
      } catch (error) {
        console.error(error);
        alert("Trade not found.");
        router.push("/trades");
      } finally {
        setLoading(false);
      }
    }

    loadTrade();
  }, [params, router]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-950 text-white text-2xl">
        Loading Trade...
      </main>
    );
  }

  if (!trade) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-950 text-red-500 text-2xl">
        Trade not found.
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-10">
      <h1 className="text-4xl font-bold text-emerald-400 mb-8">
        Edit Trade
      </h1>

      <EditTradeForm trade={trade} />
    </main>
  );
}