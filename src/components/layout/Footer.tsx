"use client";

import { useBotStatus } from "@/lib/hooks/use-bot-status";
import { formatDuration } from "@/lib/utils";

export function Footer() {
  const { data } = useBotStatus();
  const uptime = data?.uptime_seconds ?? 0;

  return (
    <footer className="flex items-center justify-between px-4 py-1.5 bg-bg-card border-t border-border text-xs text-text-dim">
      <span>DonPerro AiTrading v4.0 &middot; React Dashboard</span>
      <span>Uptime: {formatDuration(uptime)}</span>
    </footer>
  );
}
