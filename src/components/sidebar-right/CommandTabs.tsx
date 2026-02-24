"use client";

import { useState } from "react";
import { useBotStatus } from "@/lib/hooks/use-bot-status";
import { useSettings } from "@/lib/hooks/use-settings";
import { sendCommand } from "@/lib/api";
import { Card } from "@/components/shared/Card";
import { cn } from "@/lib/utils";

const AI_LEVELS = [
  { id: "off", label: "OFF", color: "text-red" },
  { id: "low", label: "LOW", color: "text-amber" },
  { id: "med", label: "MED", color: "text-blue" },
  { id: "high", label: "HIGH", color: "text-green" },
  { id: "auto", label: "AUTO", color: "text-purple" },
] as const;

const TOKEN_MODES = [
  { id: "trending", label: "Trending", color: "text-blue" },
  { id: "majors", label: "Majors", color: "text-cyan" },
] as const;

type CmdTab = "ai" | "tokens" | "tools";

export function CommandTabs() {
  const [tab, setTab] = useState<CmdTab>("ai");
  const { data: status, mutate: mutateStatus } = useBotStatus();
  const { data: settings } = useSettings();

  const currentAiLevel = settings?.ai_level || status?.ai_level || "off";
  const currentTokenMode = settings?.token_mode || status?.token_mode || "trending";

  const handleAiLevel = async (level: string) => {
    await sendCommand("ai_level", { level });
    mutateStatus();
  };

  const handleTokenMode = async (mode: string) => {
    await sendCommand("token_mode", { mode });
    mutateStatus();
  };

  const handleScan = async () => {
    await sendCommand("scan");
  };

  const handleResetStreak = async () => {
    await sendCommand("reset_streak");
    mutateStatus();
  };

  const handleArmReversal = async () => {
    await sendCommand("arm_reversal");
    mutateStatus();
  };

  return (
    <Card title="Commands">
      <div className="space-y-2">
        {/* Tab selector */}
        <div className="flex gap-1 border-b border-border pb-1">
          {(["ai", "tokens", "tools"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-2 py-0.5 text-xs rounded transition-colors capitalize",
                tab === t
                  ? "bg-bg-hover text-text-primary"
                  : "text-text-dim hover:text-text-muted"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* AI Level */}
        {tab === "ai" && (
          <div className="space-y-1">
            <div className="text-text-dim text-xs mb-1">AI Level</div>
            {AI_LEVELS.map((level) => (
              <button
                key={level.id}
                onClick={() => handleAiLevel(level.id)}
                className={cn(
                  "w-full px-2 py-1 text-xs rounded text-left transition-colors flex items-center gap-2",
                  currentAiLevel === level.id
                    ? "bg-bg-hover font-bold"
                    : "hover:bg-bg-hover/50"
                )}
              >
                <span
                  className={cn(
                    "w-2 h-2 rounded-full",
                    currentAiLevel === level.id ? "bg-green" : "bg-text-dim"
                  )}
                />
                <span className={level.color}>{level.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Token Mode */}
        {tab === "tokens" && (
          <div className="space-y-1">
            <div className="text-text-dim text-xs mb-1">Token Mode</div>
            {TOKEN_MODES.map((mode) => (
              <button
                key={mode.id}
                onClick={() => handleTokenMode(mode.id)}
                className={cn(
                  "w-full px-2 py-1 text-xs rounded text-left transition-colors flex items-center gap-2",
                  currentTokenMode === mode.id
                    ? "bg-bg-hover font-bold"
                    : "hover:bg-bg-hover/50"
                )}
              >
                <span
                  className={cn(
                    "w-2 h-2 rounded-full",
                    currentTokenMode === mode.id ? "bg-green" : "bg-text-dim"
                  )}
                />
                <span className={mode.color}>{mode.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Tools */}
        {tab === "tools" && (
          <div className="space-y-1">
            <button
              onClick={handleScan}
              className="w-full px-2 py-1 text-xs bg-bg-hover text-text-muted rounded hover:text-text-primary transition-colors text-left"
            >
              Force Scan
            </button>
            <button
              onClick={handleResetStreak}
              className="w-full px-2 py-1 text-xs bg-bg-hover text-text-muted rounded hover:text-text-primary transition-colors text-left"
            >
              Reset Streak
            </button>
            <button
              onClick={handleArmReversal}
              className={cn(
                "w-full px-2 py-1 text-xs rounded transition-colors text-left",
                settings?.reversal_armed
                  ? "bg-amber/20 text-amber font-bold"
                  : "bg-bg-hover text-text-muted hover:text-text-primary"
              )}
            >
              {settings?.reversal_armed ? "ARMED" : "Arm Reversal"}
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
