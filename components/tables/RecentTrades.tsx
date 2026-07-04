export default function RecentTrades() {

    const trades = [

        {
            id: 1023,
            pair: "XAUUSD",
            setup: "Liquidity Sweep",
            rr: "3R",
            result: "Win",
            session: "London",
        },

        {
            id: 1024,
            pair: "EURUSD",
            setup: "Fair Value Gap",
            rr: "-1R",
            result: "Loss",
            session: "New York",
        },

        {
            id: 1025,
            pair: "GBPUSD",
            setup: "Break of Structure",
            rr: "2R",
            result: "Win",
            session: "London",
        },

    ];

    return (

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mt-8">

            <h2 className="text-2xl font-bold mb-6">

                Recent Trades

            </h2>

            <table className="w-full">

                <thead>

                    <tr className="border-b border-gray-700 text-gray-400">

                        <th className="text-left py-3">Trade ID</th>

                        <th className="text-left">Pair</th>

                        <th className="text-left">Setup</th>

                        <th className="text-left">RR</th>

                        <th className="text-left">Result</th>

                        <th className="text-left">Session</th>

                    </tr>

                </thead>

                <tbody>

                    {trades.map((trade) => (

                        <tr
                            key={trade.id}
                            className="border-b border-gray-800 hover:bg-gray-800 transition"
                        >

                            <td className="py-4">{trade.id}</td>

                            <td>{trade.pair}</td>

                            <td>{trade.setup}</td>

                            <td>{trade.rr}</td>

                            <td
                                className={
                                    trade.result === "Win"
                                        ? "text-green-400"
                                        : "text-red-400"
                                }
                            >
                                {trade.result}
                            </td>

                            <td>{trade.session}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}