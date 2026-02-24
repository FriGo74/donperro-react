"use client";

import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  max = 100,
  color = "bg-green",
  label,
}: {
  value: number;
  max?: number;
  color?: string;
  label?: string;
}) {
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);
  return (
    <div className="flex items-center gap-2">
      {label && <span className="text-text-dim text-xs w-12">{label}</span>}
      <div className="flex-1 h-2 bg-bg-hover rounded-sm overflow-hidden">
        <div
          className={cn("h-full rounded-sm transition-all", color)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-text-muted text-xs w-8 text-right">
        {Math.round(pct)}%
      </span>
    </div>
  );
}
