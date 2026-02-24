"use client";

import { useSettings } from "@/lib/hooks/use-settings";
import { sendCommand } from "@/lib/api";
import { PnlBadge } from "@/components/shared/PnlBadge";
import { cn, formatUsd, formatPct } from "@/lib/utils";
import type { Position } from "@/lib/types";

function PositionRow({ pos }: { pos: Position }) {
  const handleClose = async () => {
    if (!confirm(`Close ${pos.symbol}?`)) return;
    await sendCommand("close_position", { symbol: pos.symbol });
  };

  const duration = pos.duration || "";
  const slLabel = pos.breakeven ? "BE" : formatPct(pos.sl_percent ? -pos.sl_percent : null);
  const tpLabel = pos.tp_targets?.map((t) => `+${t}%`).join("/") || "-";

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border/50 hover:bg-bg-hover text-xs">
      <button
        onClick={handleClose}
        className="text-red hover:text-red/80 font-bold text-sm leading-none"
        title="Close position"
      >
        &#10006;
      </button>
      <span className="font-bold text-text-primary w-16">{pos.symbol}</span>
      <span className="text-xs px-1 py-0.5 bg-green/20 text-green rounded">
        LONG
      </span>
      <span className="text-text-dim">
        {pos.entry_price?.toFixed(4)} &rarr; {pos.current_price?.toFixed(4)}
      </span>
      <span className="text-text-dim">
        {formatUsd(pos.entry_size || pos.amount)}
      </span>
      <PnlBadge value={pos.pnl_percent} suffix="%" className="font-bold" />
      <PnlBadge value={pos.pnl_usdt} prefix="$" />
      <span className={cn("text-xs", pos.breakeven ? "text-green" : "text-red")}>
        SL: {slLabel}
      </span>
      <span className="text-text-muted text-xs">TP: {tpLabel}</span>
      {duration && <span className="text-text-dim text-xs ml-auto">{duration}</span>}
    </div>
  );
}

export function PositionsBar() {
  const { data: settings } = useSettings();
  const positions = settings?.positions_list || [];
  const open = positions.filter(
    (p) => p.status === "OPEN" || !p.status
  );

  if (open.length === 0) {
    return (
      <div className="px-3 py-2 text-text-dim text-xs border-t border-border">
        No open positions
      </div>
    );
  }

  return (
    <div className="border-t border-border">
      <div className="px-3 py-1 text-text-dim text-xs border-b border-border">
        Open Positions ({open.length})
      </div>
      {open.map((pos) => (
        <PositionRow key={pos.symbol} pos={pos} />
      ))}
    </div>
  );
}
