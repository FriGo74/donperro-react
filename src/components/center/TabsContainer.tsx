"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { WatchlistTable } from "./WatchlistTable";
import { LogsPanel } from "./LogsPanel";
import { SignalsPanel } from "./SignalsPanel";
import { TradesPanel } from "./TradesPanel";
import { PromptsPanel } from "./PromptsPanel";

const TABS = [
  "Watchlist",
  "Logs",
  "Signals",
  "Trades",
  "AI Logs",
  "Errors",
  "Prompts",
  "Structure",
  "Backtest",
] as const;

type Tab = (typeof TABS)[number];

export function TabsContainer() {
  const [active, setActive] = useState<Tab>("Watchlist");

  return (
    <div className="flex flex-col h-full">
      <div className="flex border-b border-border overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={cn(
              "px-3 py-1.5 text-xs whitespace-nowrap transition-colors",
              active === tab
                ? "text-green border-b-2 border-green"
                : "text-text-dim hover:text-text-muted"
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-auto min-h-0">
        {active === "Watchlist" && <WatchlistTable />}
        {active === "Logs" && <LogsPanel />}
        {active === "AI Logs" && <LogsPanel filter="ai" />}
        {active === "Errors" && <LogsPanel filter="errors" />}
        {active === "Signals" && <SignalsPanel />}
        {active === "Trades" && <TradesPanel />}
        {active === "Prompts" && <PromptsPanel />}
        {active === "Structure" && (
          <div className="p-4 text-text-dim text-xs">
            Structure panel — coming in Phase 2
          </div>
        )}
        {active === "Backtest" && (
          <div className="p-4 text-text-dim text-xs">
            Backtest runner — coming in Phase 2
          </div>
        )}
      </div>
    </div>
  );
}
