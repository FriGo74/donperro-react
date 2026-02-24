"use client";

import { useWatchlist } from "@/lib/hooks/use-watchlist";
import { cn, formatPct } from "@/lib/utils";

function CellPct({ value }: { value?: number }) {
  if (value == null) return <td className="text-text-dim px-1">-</td>;
  const color =
    value > 0.5 ? "text-green" : value < -0.5 ? "text-red" : "text-text-muted";
  return <td className={cn("px-1 text-right", color)}>{formatPct(value)}</td>;
}

function SignalBar({ score }: { score: number }) {
  const pct = Math.min(Math.max(score * 10, 0), 100);
  const color =
    score >= 7 ? "bg-green" : score >= 4 ? "bg-amber" : "bg-red";
  return (
    <div className="w-16 h-2 bg-bg-hover rounded-sm overflow-hidden">
      <div className={cn("h-full rounded-sm", color)} style={{ width: `${pct}%` }} />
    </div>
  );
}

function StatusBadge({ status }: { status?: string }) {
  const s = (status || "").toUpperCase();
  const color =
    s === "READY"
      ? "text-green"
      : s === "BUILDING"
      ? "text-amber"
      : s === "COLD"
      ? "text-amber"
      : "text-text-dim";
  return <span className={cn("text-xs", color)}>{s || "-"}</span>;
}

export function WatchlistTable() {
  const { data } = useWatchlist();

  if (!data || data.length === 0) {
    return (
      <div className="p-4 text-text-dim text-xs">
        No watchlist data available
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="text-text-dim border-b border-border">
            <th className="text-left px-2 py-1">Symbol</th>
            <th className="px-1 py-1">Score</th>
            <th className="px-1 py-1" />
            <th className="text-right px-1 py-1">Spike%</th>
            <th className="text-right px-1 py-1">Mom%</th>
            <th className="text-right px-1 py-1">Vol-V%</th>
            <th className="text-right px-1 py-1">5m</th>
            <th className="text-right px-1 py-1">15m</th>
            <th className="text-right px-1 py-1">1h</th>
            <th className="text-right px-1 py-1">4h</th>
            <th className="text-right px-1 py-1">24h</th>
            <th className="text-right px-1 py-1">RSI</th>
            <th className="text-right px-1 py-1">%B</th>
            <th className="text-right px-1 py-1">L/S</th>
            <th className="text-center px-1 py-1">FVG</th>
            <th className="text-center px-1 py-1">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => {
            const sym = item.symbol || `item-${i}`;
            const score = item.signal_score ?? 0;
            const rsi = item.rsi;
            const rsiColor =
              rsi == null
                ? "text-text-dim"
                : rsi < 35
                ? "text-green"
                : rsi > 70
                ? "text-red"
                : "text-text-muted";
            const bb = item.bb_pct_b;
            const bbColor =
              bb == null
                ? "text-text-dim"
                : bb < 0.2
                ? "text-green"
                : bb > 0.8
                ? "text-red"
                : "text-text-muted";
            const ls = item.ls_ratio;
            const lsColor =
              ls == null
                ? "text-text-dim"
                : ls > 2.0
                ? "text-red"
                : ls < 0.5
                ? "text-green"
                : "text-text-muted";

            return (
              <tr
                key={sym}
                className="border-b border-border/50 hover:bg-bg-hover transition-colors"
              >
                <td className="px-2 py-1 font-bold text-text-primary">
                  {sym}
                </td>
                <td className="px-1 py-1 text-center">
                  {score.toFixed(1)}
                </td>
                <td className="px-1 py-1">
                  <SignalBar score={score} />
                </td>
                <CellPct value={item.spike_pct} />
                <CellPct value={item.momentum} />
                <CellPct value={item.vol_velocity} />
                <CellPct value={item.change_5m} />
                <CellPct value={item.change_15m} />
                <CellPct value={item.change_1h} />
                <CellPct value={item.change_4h} />
                <CellPct value={item.change_24h} />
                <td className={cn("px-1 text-right", rsiColor)}>
                  {rsi != null ? rsi.toFixed(0) : "-"}
                </td>
                <td className={cn("px-1 text-right", bbColor)}>
                  {bb != null ? bb.toFixed(2) : "-"}
                </td>
                <td className={cn("px-1 text-right", lsColor)}>
                  {ls != null ? ls.toFixed(2) : "-"}
                </td>
                <td className="px-1 text-center text-text-muted">
                  {item.fvg_signal || "-"}
                </td>
                <td className="px-1 text-center">
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
