"use client";

import type { Trade } from "@/types/trade";

type Props = {
  formData: Omit<Trade, "id" | "user_id" | "created_at">;
  setFormData: React.Dispatch<
    React.SetStateAction<Omit<Trade, "id" | "user_id" | "created_at">>
  >;
};

export default function TradeFormFields({
  formData,
  setFormData,
}: Props) {
  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "pair" ||
        name === "direction" ||
        name === "result" ||
        name === "notes" ||
        name === "emotion"
          ? value
          : Number(value),
    }));
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block mb-2">Pair</label>
        <input
          name="pair"
          value={formData.pair ?? ""}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>

      <div>
        <label className="block mb-2">Direction</label>
        <select
          name="direction"
          value={formData.direction ?? "Buy"}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        >
          <option>Buy</option>
          <option>Sell</option>
        </select>
      </div>

      <div>
        <label className="block mb-2">Entry Price</label>
        <input
          type="number"
          name="entry_price"
          value={formData.entry_price ?? 0}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>

      <div>
        <label className="block mb-2">Stop Loss</label>
        <input
          type="number"
          name="stop_loss"
          value={formData.stop_loss ?? 0}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>

      <div>
        <label className="block mb-2">Take Profit</label>
        <input
          type="number"
          name="take_profit"
          value={formData.take_profit ?? 0}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>

      <div>
        <label className="block mb-2">Lot Size</label>
        <input
          type="number"
          name="lot_size"
          value={formData.lot_size ?? 0}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>

      <div>
        <label className="block mb-2">Risk %</label>
        <input
          type="number"
          name="risk_percent"
          value={formData.risk_percent ?? 0}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>

      <div>
        <label className="block mb-2">Result</label>
        <select
          name="result"
          value={formData.result ?? "Win"}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        >
          <option>Win</option>
          <option>Loss</option>
          <option>Break Even</option>
        </select>
      </div>

      <div>
        <label className="block mb-2">Profit / Loss</label>
        <input
          type="number"
          name="profit_loss"
          value={formData.profit_loss ?? 0}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>

      <div>
        <label className="block mb-2">RR Ratio</label>
        <input
          type="number"
          name="rr_ratio"
          value={formData.rr_ratio ?? 0}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block mb-2">Emotion</label>
        <input
          name="emotion"
          value={formData.emotion ?? ""}
          onChange={handleChange}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block mb-2">Notes</label>
        <textarea
          name="notes"
          value={formData.notes ?? ""}
          onChange={handleChange}
          rows={5}
          className="w-full rounded-lg bg-gray-800 p-3"
        />
      </div>
    </div>
  );
}