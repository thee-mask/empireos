import { ShieldCheck } from "lucide-react";

export default function EmpireScore() {
  const scores = [
    { title: "Discipline", value: 95 },
    { title: "Psychology", value: 91 },
    { title: "Risk Management", value: 100 },
    { title: "Patience", value: 87 },
  ];

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">

      <div className="flex items-center gap-2 mb-6">
        <ShieldCheck className="text-emerald-400" />
        <h2 className="text-xl font-bold">
          Empire Score
        </h2>
      </div>

      <div className="space-y-5">
        {scores.map((score) => (
          <div key={score.title}>

            <div className="flex justify-between mb-2">
              <span>{score.title}</span>
              <span>{score.value}%</span>
            </div>

            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className="bg-emerald-500 h-3 rounded-full"
                style={{ width: `${score.value}%` }}
              />
            </div>

          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-gray-800 pt-5">

        <div className="flex justify-between text-lg font-bold">
          <span>Overall Empire Score</span>
          <span className="text-emerald-400">93%</span>
        </div>

      </div>

    </div>
  );
}