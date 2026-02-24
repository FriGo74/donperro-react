"use client";

import { useSignals } from "@/lib/hooks/use-signals";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<string, string> = {
  EXECUTED: "text-green",
  APPROVED: "text-green",
  BUY: "text-green",
  REJECTED: "text-red",
  SKIPPED: "text-amber",
  ANALYZING: "text-text-dim",
};

export function SignalsPanel() {
  const { data } = useSignals();

  if (!data || data.length === 0) {
    return (
      <div className="p-4 text-text-dim text-xs">No signals yet</div>
    );
  }

  return (
    <div className="overflow-auto h-full">
      <table className="w-full text-xs">
        <thead>
          <tr className="text-text-dim border-b border-border">
            <th className="text-left px-2 py-1">Time</th>
            <th className="text-left px-2 py-1">Symbol</th>
            <th className="text-left px-2 py-1">Type</th>
            <th className="text-left px-2 py-1">Status</th>
            <th className="text-left px-2 py-1">Detail</th>
          </tr>
        </thead>
        <tbody>
          {[...data].reverse().map((sig, i) => {
            const time = sig.ts?.split("T")[1]?.split(".")[0] || "";
            const statusColor =
              STATUS_COLORS[sig.status?.toUpperCase()] || "text-text-muted";
            return (
              <tr
                key={`${sig.ts}-${i}`}
                className="border-b border-border/50 hover:bg-bg-hover"
              >
                <td className="px-2 py-1 text-text-dim">{time}</td>
                <td className="px-2 py-1 font-bold text-text-primary">
                  {sig.symbol}
                </td>
                <td className="px-2 py-1 text-text-muted">{sig.type}</td>
                <td className={cn("px-2 py-1 uppercase font-bold", statusColor)}>
                  {sig.status}
                </td>
                <td className="px-2 py-1 text-text-dim truncate max-w-[200px]">
                  {sig.detail}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
