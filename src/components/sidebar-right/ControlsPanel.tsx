"use client";

import { useBotStatus } from "@/lib/hooks/use-bot-status";
import { sendCommand } from "@/lib/api";
import { Card } from "@/components/shared/Card";
import { cn } from "@/lib/utils";

export function ControlsPanel() {
  const { data, mutate } = useBotStatus();

  const handleCloseAll = async () => {
    if (!confirm("Close ALL positions?")) return;
    await sendCommand("close_all");
    mutate();
  };

  const handleAutoToggle = async () => {
    await sendCommand("auto_toggle");
    mutate();
  };

  const autoOn = data?.auto_entry ?? false;

  return (
    <Card title="Controls">
      <div className="space-y-2">
        <button
          onClick={handleCloseAll}
          className="w-full px-3 py-1.5 text-xs bg-red/20 text-red rounded hover:bg-red/30 transition-colors font-bold"
        >
          Close All Positions
        </button>
        <button
          onClick={handleAutoToggle}
          className={cn(
            "w-full px-3 py-1.5 text-xs rounded transition-colors font-bold",
            autoOn
              ? "bg-green/20 text-green hover:bg-green/30"
              : "bg-bg-hover text-text-dim hover:text-text-muted"
          )}
        >
          Auto Entry: {autoOn ? "ON" : "OFF"}
        </button>
      </div>
    </Card>
  );
}
