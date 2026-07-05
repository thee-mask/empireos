type Trade = {
  id: string;
  pair: string;
  direction: string;
  result: string;
  profit_loss: number;
};

type RecentTradesProps = {
  trades: Trade[];
};

export default function RecentTrades({
  trades,
}: RecentTradesProps) {
  return (
    <div className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-emerald-400 mb-6">
        Recent Trades
      </h2>

      {trades.length === 0 ? (
        <p className="text-gray-400">
          No trades found.
        </p>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="text-left border-b border-gray-700">
              <th className="pb-3">Pair</th>
              <th className="pb-3">Direction</th>
              <th className="pb-3">Result</th>
              <th className="pb-3">Profit / Loss</th>
            </tr>
          </thead>

          <tbody>
            {trades.map((trade) => (
              <tr
                key={trade.id}
                className="border-b border-gray-800"
              >
                <td className="py-4">{trade.pair}</td>

                <td className="py-4">
                  {trade.direction}
                </td>

                <td
                  className={`py-4 font-semibold ${
                    trade.result === "Win"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {trade.result}
                </td>

                <td
                  className={`py-4 font-semibold ${
                    trade.profit_loss >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {trade.profit_loss}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}