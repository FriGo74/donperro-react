export interface BotStatus {
  mode: string;
  running: boolean;
  auto_entry: boolean;
  auto_tp: boolean;
  ai_enabled: boolean;
  ai_level: string;
  max_positions: number;
  daily_trades: number;
  max_trades: number;
  uptime_seconds: number;
  token_mode: string;
  reversal_armed: boolean;
  entry_size: number;
  stop_loss: number;
  take_profit: number[];
}

export interface AccountData {
  balance: number;
  free_balance: number;
  today_pnl: number;
  today_trades: number;
  realized_pnl: number;
  open_pnl: number;
  win_rate: number;
  total_wins: number;
  total_losses: number;
  total_pnl: number;
  best_trade: number;
  worst_trade: number;
  consecutive_losses: number;
  daily_trade_count: number;
  max_drawdown: number;
}

export interface SettingsSnapshot {
  regime: string;
  btc_1h?: number;
  btc_4h?: number;
  eth_1h?: number;
  eth_4h?: number;
  sol_1h?: number;
  sol_4h?: number;
  xrp_1h?: number;
  xrp_4h?: number;
  tp_mult: number;
  sl_mult: number;
  usdt_dominance?: number;
  wyckoff_phase: string;
  context_score: number;
  context_breakdown: Record<string, number>;
  positions_list: Position[];
  daily_pnl: number;
  daily_trade_count: number;
  consecutive_losses: number;
  ai_level: string;
  token_mode: string;
  reversal_armed: boolean;
}

export interface Position {
  symbol: string;
  entry_price: number;
  current_price: number;
  amount: number;
  entry_size?: number;
  pnl_percent: number;
  pnl_usdt: number;
  sl_percent?: number;
  tp_targets?: number[];
  trail_pct?: number;
  breakeven?: boolean;
  entry_time?: string;
  duration?: string;
  status?: string;
}

export interface AIStats {
  ai_active: boolean;
  approved: number;
  rejected: number;
  total_evals: number;
  ai_pos_managed: number;
  ai_pos_holds: number;
  ai_pos_sells: number;
  ai_pos_adjusts: number;
  last_pos_action: string;
  consecutive_losses: number;
}

export interface LogEntry {
  ts: string;
  level: string;
  msg: string;
}

export interface SignalEntry {
  ts: string;
  symbol: string;
  type: string;
  status: string;
  detail: string;
}

export interface WatchlistItem {
  symbol?: string;
  signal_score?: number;
  price_change?: number;
  momentum?: number;
  vol_velocity?: number;
  change_5m?: number;
  change_15m?: number;
  change_1h?: number;
  change_4h?: number;
  change_24h?: number;
  rsi?: number;
  bb_pct_b?: number;
  ls_ratio?: number;
  fvg_signal?: string;
  status?: string;
  spike_pct?: number;
  [key: string]: unknown;
}

export interface SystemInfo {
  uptime_seconds: number;
  memory_mb: number;
}

export interface RegimeData {
  regime: {
    regime?: string;
    btc_1h?: number;
    btc_4h?: number;
    tp_mult?: number;
    sl_mult?: number;
    [key: string]: unknown;
  };
  context_score: {
    score?: number;
    breakdown?: Record<string, number>;
  };
}

export interface TradeEntry {
  timestamp: string;
  action: string;
  symbol: string;
  price: number;
  amount: number;
  pnl?: number;
  exit_reason?: string;
  [key: string]: unknown;
}

export interface BacktestStatus {
  running: boolean;
  pid: number | null;
  lines: number;
  last_lines: string[];
  error: string | null;
  command: string;
}

export interface BacktestResults {
  source: "last_run" | "file" | null;
  data: Record<string, unknown> | null;
  output?: string[];
}
