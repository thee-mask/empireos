export default function TradeDetails() {
  return (
    <main className="min-h-screen bg-gray-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-2">
        XAUUSD Trade Review
      </h1>

      <p className="text-gray-400 mb-10">
        Liquidity Sweep • London Session • +3R
      </p>

      {/* Trade Information */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 mb-8">

        <h2 className="text-2xl font-semibold mb-6">
          Trade Information
        </h2>

        <div className="grid grid-cols-2 gap-6">

          <div>
            <p className="text-gray-400">Pair</p>
            <p>XAUUSD</p>
          </div>

          <div>
            <p className="text-gray-400">Result</p>
            <p className="text-green-400">Win</p>
          </div>

          <div>
            <p className="text-gray-400">Risk Reward</p>
            <p>3R</p>
          </div>

          <div>
            <p className="text-gray-400">Session</p>
            <p>London</p>
          </div>

        </div>

      </div>

      {/* Psychology */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 mb-8">

        <h2 className="text-2xl font-semibold mb-6">
          Psychology
        </h2>

        <p className="mb-3">
          😊 Emotion Before Entry:
          <span className="text-emerald-400"> Calm</span>
        </p>

        <p className="mb-3">
          😌 Emotion After Exit:
          <span className="text-emerald-400"> Confident</span>
        </p>

        <p>
          Rule Adherence:
          <span className="text-emerald-400"> 100%</span>
        </p>

      </div>

      {/* Emperor AI */}
      <div className="bg-gray-900 rounded-xl p-6 border border-emerald-600">

        <h2 className="text-2xl font-semibold text-emerald-400 mb-6">
          👑 Emperor Analysis
        </h2>

        <p className="text-gray-300 leading-8">
          Excellent execution.
          You waited patiently for confirmation before entering.
          Your stop loss remained untouched throughout the trade,
          and your exit matched your original trading plan.
          Continue executing trades with this level of discipline.
        </p>

      </div>

    </main>
  );
}