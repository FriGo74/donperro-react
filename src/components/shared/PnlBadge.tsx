"use client";

import { cn } from "@/lib/utils";

export function PnlBadge({
  value,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number | undefined | null;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  if (value == null) return <span className="text-text-dim">-</span>;
  const isPositive = value > 0;
  const sign = isPositive ? "+" : "";
  return (
    <span
      className={cn(
        isPositive ? "text-green" : value < 0 ? "text-red" : "text-text-muted",
        className
      )}
    >
      {prefix}
      {sign}
      {value.toFixed(2)}
      {suffix}
    </span>
  );
}
