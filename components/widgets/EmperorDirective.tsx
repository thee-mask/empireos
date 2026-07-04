import { Crown } from "lucide-react";

export default function EmperorDirective() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mt-8">

      <div className="flex items-center gap-3 mb-6">
        <Crown className="text-yellow-400" size={28} />

        <h2 className="text-2xl font-bold">
          The Emperor's Directive
        </h2>
      </div>

      <div className="space-y-5 text-gray-300 leading-8">

        <p>
          Yesterday you respected your risk management rules.
        </p>

        <p>
          However, you exited two winning trades before your planned Take Profit.
        </p>

        <p className="text-emerald-400 font-semibold">
          Today's Objective
        </p>

        <p>
          Hold every winning trade until either your Stop Loss or your planned Take Profit is reached.
        </p>

        <div className="border-l-4 border-yellow-400 pl-4 italic text-gray-400">
          "Discipline builds empires. One trade does not define you. Your habits do."
        </div>

      </div>
    </div>
  );
}