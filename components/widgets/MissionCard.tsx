import { CheckCircle2 } from "lucide-react";

export default function MissionCard() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">

      <h2 className="text-xl font-bold mb-6">
        🎯 Today's Mission
      </h2>

      <div className="space-y-4">

        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-emerald-400" size={20} />
          <p>Wait for confirmation before entry</p>
        </div>

        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-emerald-400" size={20} />
          <p>Risk exactly 1%</p>
        </div>

        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-emerald-400" size={20} />
          <p>Maximum 3 trades</p>
        </div>

        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-emerald-400" size={20} />
          <p>Journal every trade</p>
        </div>

      </div>

      <div className="mt-8">

        <div className="flex justify-between mb-2">
          <span>Daily Progress</span>
          <span>75%</span>
        </div>

        <div className="w-full bg-gray-700 rounded-full h-3">
          <div className="bg-emerald-500 h-3 rounded-full w-3/4"></div>
        </div>

      </div>

    </div>
  );
}