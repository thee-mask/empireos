import { supabase } from "./supabase";
import type { Trade } from "@/types/trade";

export async function getAnalytics(userId: string) {
  const { data, error } = await supabase
    .from("trades")
    .select("*")
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }

  const trades = (data as Trade[]) ?? [];

  const totalTrades = trades.length;

  const wins = trades.filter(
    (trade) => trade.result === "Win"
  ).length;

  const losses = trades.filter(
    (trade) => trade.result === "Loss"
  ).length;

  const breakEven = trades.filter(
    (trade) => trade.result === "Break Even"
  ).length;

  const winRate =
    totalTrades === 0
      ? 0
      : Math.round((wins / totalTrades) * 100);

  const totalProfit = trades.reduce(
    (sum, trade) => sum + Number(trade.profit_loss),
    0
  );

  const averageProfit =
    totalTrades === 0
      ? 0
      : Number((totalProfit / totalTrades).toFixed(2));

  const bestTrade =
    trades.length > 0
      ? Math.max(...trades.map((t) => t.profit_loss))
      : 0;

  const worstTrade =
    trades.length > 0
      ? Math.min(...trades.map((t) => t.profit_loss))
      : 0;

  return {
    trades,
    totalTrades,
    wins,
    losses,
    breakEven,
    winRate,
    totalProfit,
    averageProfit,
    bestTrade,
    worstTrade,
  };
}