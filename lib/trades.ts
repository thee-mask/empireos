import { supabase } from "./supabase";
import type { Trade } from "@/types/trade";

export async function getTrades(userId: string): Promise<Trade[]> {
  const { data, error } = await supabase
    .from("trades")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data as Trade[]) ?? [];
}

export async function getTrade(
  id: string,
  userId: string
): Promise<Trade> {
  const { data, error } = await supabase
    .from("trades")
    .select("*")
    .eq("id", id)
    .eq("user_id", userId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Trade;
}

export async function createTrade(
  trade: Omit<Trade, "id" | "created_at">
) {
  const { error } = await supabase
    .from("trades")
    .insert([trade]);

  if (error) {
    throw new Error(error.message);
  }
}

export async function updateTrade(
  id: string,
  userId: string,
  updates: Partial<Omit<Trade, "id" | "user_id" | "created_at">>
) {
  const { error } = await supabase
    .from("trades")
    .update(updates)
    .eq("id", id)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteTrade(
  id: string,
  userId: string
) {
  const { error } = await supabase
    .from("trades")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }
}