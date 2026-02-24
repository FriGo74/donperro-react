"use client";

import { useEffect, useState } from "react";
import { useBotStatus } from "@/lib/hooks/use-bot-status";
import { StatusDot } from "@/components/shared/StatusDot";
import { cn } from "@/lib/utils";

export function Header() {
  const { data } = useBotStatus();
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString("en-US", { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const mode = data?.mode || "unknown";
  const isLive = mode !== "test" && mode !== "paper";

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-bg-card border-b border-border">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-green font-bold text-lg">&#9670;</span>
          <span className="font-bold text-text-primary">DONPERRO</span>
          <span className="text-text-muted">AiTrading</span>
        </div>
        <span
          className={cn(
            "px-2 py-0.5 rounded text-xs font-bold uppercase",
            isLive
              ? "bg-green/20 text-green"
              : "bg-amber/20 text-amber"
          )}
        >
          {isLive ? "LIVE" : "PAPER"}
        </span>
        <span
          className={cn(
            "px-2 py-0.5 rounded text-xs uppercase",
            "bg-bg-hover text-text-muted"
          )}
        >
          {mode}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <StatusDot active={data?.running ?? false} label="Bot" />
          <StatusDot active={data?.ai_enabled ?? false} label="AI" />
          <StatusDot active={data?.auto_entry ?? false} label="Auto" />
        </div>
        <span className="text-text-muted font-mono">{clock}</span>
      </div>
    </header>
  );
}
