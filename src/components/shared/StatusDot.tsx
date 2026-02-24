"use client";

import { cn } from "@/lib/utils";

export function StatusDot({
  active,
  label,
  color,
}: {
  active: boolean;
  label?: string;
  color?: string;
}) {
  const dotColor = color || (active ? "bg-green" : "bg-red");
  return (
    <div className="flex items-center gap-1.5">
      <div className={cn("w-2 h-2 rounded-full", dotColor)} />
      {label && (
        <span className="text-text-muted text-xs">{label}</span>
      )}
    </div>
  );
}
