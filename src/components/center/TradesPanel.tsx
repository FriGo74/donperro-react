"use client";

import { useTrades } from "@/lib/hooks/use-trades";
import { cn, formatUsd, pnlColor } from "@/lib/utils";

export function TradesPanel() {
  const { data } = useTrades();

  if (!data || data.length === 0) {
    return (
      <div className="p-4 text-text-dim text-xs">No trades yet</div>
    );
  }

  const trades = Array.isArray(data) ? data : [];

  return (
    <div className="overflow-auto h-full">
      <table className="w-full text-xs">
        <thead>
          <tr className="text-text-dim border-b border-border">
            <th className="text-left px-2 py-1">Time</th>
            <th className="text-left px-2 py-1">Symbol</th>
            <th className="text-left px-2 py-1">Side</th>
            <th className="text-right px-2 py-1">Price</th>
            <th className="text-right px-2 py-1">PnL</th>
            <th className="text-left px-2 py-1">Reason</th>
          </tr>
        </thead>
        <tbody>
          {[...trades].reverse().map((trade, i) => {
            const time =
              trade.timestamp?.split("T")[1]?.split(".")[0] ||
              trade.timestamp ||
              "";
            const pnl = trade.pnl ?? 0;
            return (
              <tr
                key={`${trade.timestamp}-${i}`}
                className="border-b border-border/50 hover:bg-bg-hover"
              >
                <td className="px-2 py-1 text-text-dim">{time}</td>
                <td className="px-2 py-1 font-bold text-text-primary">
                  {trade.symbol}
                </td>
                <td
                  className={cn(
                    "px-2 py-1 uppercase font-bold",
                    trade.action === "buy" ? "text-green" : "text-red"
                  )}
                >
                  {trade.action}
                </td>
                <td className="px-2 py-1 text-right text-text-muted">
                  {trade.price?.toFixed(4)}
                </td>
                <td className={cn("px-2 py-1 text-right", pnlColor(pnl))}>
                  {pnl !== 0 ? formatUsd(pnl) : "-"}
                </td>
                <td className="px-2 py-1 text-text-dim">
                  {trade.exit_reason || "-"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
