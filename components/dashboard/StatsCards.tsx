type StatsProps = {
  totalTrades: number;
  winRate: number;
  profitLoss: number;
  currentStreak: number;
};

export default function StatsCards({
  totalTrades,
  winRate,
  profitLoss,
  currentStreak,
}: StatsProps) {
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
      title: "Profit / Loss",
      value: profitLoss,
    },
    {
      title: "Current Streak",
      value: currentStreak,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
        >
          <p className="text-gray-400">{card.title}</p>

          <h2 className="text-4xl font-bold text-emerald-400 mt-4">
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}