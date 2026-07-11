"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Entry = {
  id: string;
  content: string;
  created_at: string;
};

export default function SelfMasteryPage() {
  const [content, setContent] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fearExits, setFearExits] = useState(0);
const [fomoEntries, setFomoEntries] = useState(0);
const [disciplineScore, setDisciplineScore] = useState(0);
const [psychologyScore, setPsychologyScore] = useState(0);
const [coachMessage, setCoachMessage] =
  useState(
    "Write more reflections to receive AI insights."
  );
function analyzeEntries(entries: Entry[]) {
  let fear = 0;
  let fomo = 0;
  let discipline = 0;

  entries.forEach((entry) => {
    const text = entry.content.toLowerCase();

    // Fear detection
    if (
      text.includes("afraid") ||
      text.includes("fear") ||
      text.includes("scared")
    ) {
      fear++;
    }

    // FOMO detection
    if (
      text.includes("fomo") ||
      text.includes("miss") ||
      text.includes("didn't want to miss")
    ) {
      fomo++;
    }

    // Discipline detection
    if (
      text.includes("plan") ||
      text.includes("patient") ||
      text.includes("discipline") ||
      text.includes("followed my rules")
    ) {
      discipline++;
    }
  });

  setFearExits(fear);
  setFomoEntries(fomo);

  const score =
    entries.length === 0
      ? 0
      : Math.round(
          (discipline / entries.length) * 100
        );

  setDisciplineScore(score);
  setPsychologyScore(score);
  if (entries.length === 0) {
  setCoachMessage(
    "Write more reflections to receive AI insights."
  );
} else if (fear >= 3) {
  setCoachMessage(
    "You frequently exit trades due to fear. Trust your stop loss and follow your trading plan."
  );
} else if (fomo >= 3) {
  setCoachMessage(
    "You are showing signs of FOMO. Wait for your setups and avoid chasing the market."
  );
} else if (score >= 70) {
  setCoachMessage(
    "Excellent discipline. You are becoming more process-driven and emotionally stable."
  );
} else {
  setCoachMessage(
    "You are improving. Continue journaling and focus on executing your plan consistently."
  );
}
}

  async function loadEntries() {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("journal_entries")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", {
          ascending: false,
        });

      if (error) throw error;

      const journal = data ?? [];

setEntries(journal);
analyzeEntries(journal);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEntries();
  }, []);

  async function handleSave() {
    if (!content.trim()) return;

    try {
      setSaving(true);

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        alert("Please login first.");
        return;
      }

      const { error } = await supabase
        .from("journal_entries")
        .insert({
          user_id: session.user.id,
          content: content.trim(),
        });

      if (error) throw error;

      setContent("");
      await loadEntries();
    } catch (error) {
      console.error(error);
      alert("Failed to save reflection.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="relative min-h-screen bg-[#020617] text-white overflow-hidden">

      {/* Ambient Lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[160px]" />

      <div className="absolute top-1/2 left-0 -translate-y-1/2 h-[450px] w-[450px] rounded-full bg-emerald-500/10 blur-[140px]" />

      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative z-10 p-10">

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-6xl font-extrabold bg-gradient-to-r from-emerald-300 via-cyan-300 to-emerald-500 bg-clip-text text-transparent">
            🧠 Self-Mastery
          </h1>

          <p className="text-slate-400 mt-4 text-lg">
            Master yourself. Master the market.
          </p>
        </div>

        {/* Journal Card */}
        <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-[32px] p-8 shadow-[0_0_50px_rgba(16,185,129,0.08)] mb-10">

          <h2 className="text-3xl font-bold mb-6">
            Today's Reflection
          </h2>

          <textarea
            value={content}
            onChange={(e) =>
              setContent(e.target.value)
            }
            placeholder="Write anything about your trades, thoughts, emotions, mistakes, lessons or victories..."
            className="
              w-full
              h-64
              bg-slate-950/80
              border
              border-slate-800
              rounded-3xl
              p-6
              text-lg
              text-slate-300
              resize-none
              outline-none
              focus:border-emerald-500
              focus:shadow-[0_0_30px_rgba(16,185,129,0.25)]
              transition-all
            "
          />

          <button
            onClick={handleSave}
            disabled={saving}
            className="
              mt-8
              px-8
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-emerald-500
              to-cyan-500
              text-black
              font-bold
              shadow-[0_0_30px_rgba(16,185,129,0.3)]
              hover:scale-105
              transition-all
              duration-300
              disabled:opacity-50
            "
          >
            {saving
              ? "Saving..."
              : "Save Reflection"}
          </button>

        </div>

        {/* AI Cards Placeholder */}
        {/* AI Insights */}
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">

  {/* Fear Exits */}
  <div
    className="
      bg-slate-900/70
      backdrop-blur-xl
      border border-red-500/20
      rounded-3xl
      p-6
      shadow-[0_0_35px_rgba(239,68,68,0.12)]
      hover:scale-[1.02]
      transition-all
    "
  >
    <p className="text-slate-400 text-sm mb-4">
      Fear Exits
    </p>

    <h3 className="text-5xl font-bold text-red-400">
      {fearExits}
    </h3>

    <p className="text-slate-500 text-sm mt-4">
      Fear-based exits detected
    </p>
  </div>

  {/* FOMO Entries */}
  <div
    className="
      bg-slate-900/70
      backdrop-blur-xl
      border border-orange-500/20
      rounded-3xl
      p-6
      shadow-[0_0_35px_rgba(249,115,22,0.12)]
      hover:scale-[1.02]
      transition-all
    "
  >
    <p className="text-slate-400 text-sm mb-4">
      FOMO Entries
    </p>

    <h3 className="text-5xl font-bold text-orange-400">
      {fomoEntries}
    </h3>

    <p className="text-slate-500 text-sm mt-4">
      Fear of missing out signals
    </p>
  </div>

  {/* Discipline Score */}
  <div
    className="
      bg-slate-900/70
      backdrop-blur-xl
      border border-emerald-500/20
      rounded-3xl
      p-6
      shadow-[0_0_35px_rgba(16,185,129,0.12)]
      hover:scale-[1.02]
      transition-all
    "
  >
    <p className="text-slate-400 text-sm mb-4">
      Discipline Score
    </p>

    <h3 className="text-5xl font-bold text-emerald-400">
      {disciplineScore}%
    </h3>

    <p className="text-slate-500 text-sm mt-4">
      Rule-following progress
    </p>
  </div>

  {/* Psychology Score */}
  <div
    className="
      bg-slate-900/70
      backdrop-blur-xl
      border border-cyan-500/20
      rounded-3xl
      p-6
      shadow-[0_0_35px_rgba(6,182,212,0.12)]
      hover:scale-[1.02]
      transition-all
    "
  >
    <p className="text-slate-400 text-sm mb-4">
      Psychology Score
    </p>

    <h3 className="text-5xl font-bold text-cyan-400">
      {psychologyScore}%
    </h3>

    <p className="text-slate-500 text-sm mt-4">
      Emotional stability trend
    </p>
  </div>

</div>
{/* AI Coach */}
<div
  className="
    bg-slate-900/70
    backdrop-blur-xl
    border
    border-cyan-500/20
    rounded-[32px]
    p-8
    mb-12
    shadow-[0_0_50px_rgba(6,182,212,0.12)]
    relative
    overflow-hidden
  "
>
  {/* Ambient Glow */}
  <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-cyan-500/10 blur-[80px]" />

  <div className="relative z-10">
    <div className="flex items-center gap-4 mb-6">
      <div
        className="
          h-14
          w-14
          rounded-2xl
          bg-cyan-500/10
          flex
          items-center
          justify-center
          text-3xl
          border
          border-cyan-500/20
        "
      >
        🧠
      </div>

      <div>
        <h2 className="text-3xl font-bold">
          AI Coach
        </h2>

        <p className="text-slate-400">
          Trading psychology insights
        </p>
      </div>
    </div>

    <div
      className="
        bg-slate-950/50
        border
        border-slate-800
        rounded-3xl
        p-6
      "
    >
      <p className="text-slate-300 text-lg leading-8">
        {coachMessage}
      </p>
    </div>
  </div>
</div>

        {/* Recent Reflections */}
        <div>
          <h2 className="text-4xl font-bold mb-8">
            Recent Reflections
          </h2>

          {loading ? (
            <p className="text-slate-400">
              Loading...
            </p>
          ) : entries.length === 0 ? (
            <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-3xl p-10 text-slate-500">
              No reflections yet.
            </div>
          ) : (
            <div className="space-y-6">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="
                    bg-slate-900/70
                    backdrop-blur-xl
                    border
                    border-slate-800
                    rounded-3xl
                    p-8
                    hover:border-emerald-500/30
                    transition-all
                  "
                >
                  <p className="text-slate-300 whitespace-pre-wrap text-lg leading-8">
                    {entry.content}
                  </p>

                  <p className="text-slate-500 text-sm mt-6">
                    {new Date(
                      entry.created_at
                    ).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}