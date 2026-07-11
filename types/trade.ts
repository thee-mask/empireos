export interface Trade {
  id: string;
  user_id: string;

  pair: string;

  direction: "Buy" | "Sell";

  entry_price: number;
  stop_loss: number;
  take_profit: number;

  lot_size: number;
  risk_percent: number;

  result: "Win" | "Loss" | "Break Even";

  profit_loss: number;

  rr_ratio?: number;

  emotion?: string;

  notes: string;

  created_at: string;
}