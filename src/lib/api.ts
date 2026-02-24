// In production (donperro.io), Nginx maps /bot/ -> localhost:8001
// In dev, Next.js rewrites /api/ -> localhost:8000/api/
const API_BASE =
  typeof window !== "undefined" && window.location.pathname.startsWith("/dashboard")
    ? "/bot/api"
    : "/api";

export const fetcher = (url: string) =>
  fetch(url).then((r) => r.json());

export const ENDPOINTS = {
  botStatus: `${API_BASE}/bot-status`,
  account: `${API_BASE}/account`,
  settingsSnapshot: `${API_BASE}/settings-snapshot`,
  regime: `${API_BASE}/regime`,
  watchlistFull: `${API_BASE}/watchlist-full`,
  signals: `${API_BASE}/signals`,
  aiStats: `${API_BASE}/ai-stats`,
  logs: `${API_BASE}/logs`,
  positions: `${API_BASE}/positions`,
  trades: `${API_BASE}/trades`,
  circuitBreaker: `${API_BASE}/circuit-breaker`,
  system: `${API_BASE}/system`,
  structure: `${API_BASE}/structure`,
  botSettings: `${API_BASE}/bot-settings`,
  prompts: `${API_BASE}/prompts`,
  backtestRun: `${API_BASE}/backtest/run`,
  backtestStatus: `${API_BASE}/backtest/status`,
  backtestResults: `${API_BASE}/backtest/results`,
  backtestApply: `${API_BASE}/backtest/apply`,
} as const;

export async function sendCommand(
  command: string,
  args?: Record<string, unknown>
) {
  const res = await fetch(`${API_BASE}/command`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ command, args }),
  });
  return res.json();
}

export async function postJson(url: string, body: Record<string, unknown>) {
  // Ensure prompts URLs also use the right base
  const finalUrl = url.startsWith("/api/") ? url.replace("/api/", `${API_BASE}/`) : url;
  const res = await fetch(finalUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}
