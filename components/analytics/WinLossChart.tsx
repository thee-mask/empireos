"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

type Props = {
  wins: number;
  losses: number;
  breakEven: number;
};

const COLORS = ["#10B981", "#EF4444", "#FACC15"];

export default function WinLossChart({
  wins,
  losses,
  breakEven,
}: Props) {
  const data = [
    { name: "Wins", value: wins },
    { name: "Losses", value: losses },
    { name: "Break Even", value: breakEven },
  ];

  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 mt-8">
      <h2 className="text-2xl font-bold text-white mb-6">
        Win / Loss Distribution
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              outerRadius={110}
              label
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}