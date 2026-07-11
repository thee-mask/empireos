"use client";

type Props = {
  totalTrades: number;
  winRate: number;
  totalProfit: number;
  averageProfit: number;
  bestTrade: number;
  worstTrade: number;
};

export default function AnalyticsCards({
  totalTrades,
  winRate,
  totalProfit,
  averageProfit,
  bestTrade,
  worstTrade,
}: Props) {
  const cards = [
    {
      title: "Total Trades",
      value: totalTrades,
    },
    {
      title: "Win Rate",
      value: `${winRate}%`,
    },
    {
      title: "Net Profit",
      value: totalProfit.toFixed(2),
    },
    {
      title: "Average Profit",
      value: averageProfit.toFixed(2),
    },
    {
      title: "Best Trade",
      value: bestTrade.toFixed(2),
    },
    {
      title: "Worst Trade",
      value: worstTrade.toFixed(2),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-gray-900 rounded-xl p-6 border border-gray-800"
        >
          <p className="text-gray-400 text-sm">
            {card.title}
          </p>

          <h2 className="text-3xl font-bold mt-3 text-emerald-400">
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}