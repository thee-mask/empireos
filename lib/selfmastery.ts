import { supabase } from "./supabase";

export async function saveJournalEntry(
  userId: string,
  content: string
) {
  const { error } = await supabase
    .from("journal_entries")
    .insert({
      user_id: userId,
      content,
    });

  if (error) throw error;
}

export async function getJournalEntries(
  userId: string
) {
  const { data, error } = await supabase
    .from("journal_entries")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

  return data ?? [];
}