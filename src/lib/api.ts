export const fetcher = (url: string) =>
  fetch(url).then((r) => r.json());

export const ENDPOINTS = {
  botStatus: "/api/bot-status",
  account: "/api/account",
  settingsSnapshot: "/api/settings-snapshot",
  regime: "/api/regime",
  watchlistFull: "/api/watchlist-full",
  signals: "/api/signals",
  aiStats: "/api/ai-stats",
  logs: "/api/logs",
  positions: "/api/positions",
  trades: "/api/trades",
  circuitBreaker: "/api/circuit-breaker",
  system: "/api/system",
  structure: "/api/structure",
  botSettings: "/api/bot-settings",
  prompts: "/api/prompts",
  backtestStatus: "/api/backtest/status",
  backtestResults: "/api/backtest/results",
} as const;

export async function sendCommand(
  command: string,
  args?: Record<string, unknown>
) {
  const res = await fetch("/api/command", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ command, args }),
  });
  return res.json();
}

export async function postJson(url: string, body: Record<string, unknown>) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}
