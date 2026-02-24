"use client";

import { useAIStats } from "@/lib/hooks/use-ai-stats";
import { useSettings } from "@/lib/hooks/use-settings";
import { Card } from "@/components/shared/Card";
import { StatRow } from "@/components/shared/StatRow";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { StatusDot } from "@/components/shared/StatusDot";
import { cn } from "@/lib/utils";

const LEVEL_COLORS: Record<string, string> = {
  off: "text-red",
  low: "text-amber",
  med: "text-blue",
  high: "text-green",
  auto: "text-purple",
};

export function AIAdvisorWidget() {
  const { data: ai } = useAIStats();
  const { data: settings } = useSettings();

  if (!ai) {
    return (
      <Card title="AI Advisor">
        <div className="text-text-dim text-xs">Loading...</div>
      </Card>
    );
  }

  const total = (ai.approved ?? 0) + (ai.rejected ?? 0);
  const approvalRate = total > 0 ? ((ai.approved / total) * 100) : 0;
  const level = settings?.ai_level || "off";
  const tokenMode = settings?.token_mode || "trending";

  return (
    <Card title="AI Advisor">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <StatusDot active={ai.ai_active} label="AI" />
          <span
            className={cn(
              "text-xs font-bold uppercase",
              LEVEL_COLORS[level] || "text-text-dim"
            )}
          >
            {level}
          </span>
        </div>

        <div className="flex justify-between items-center text-xs">
          <span className="text-text-dim">Token Mode</span>
          <span className="text-cyan uppercase text-xs">{tokenMode}</span>
        </div>

        <div className="border-t border-border my-1.5" />

        <div className="text-text-dim text-xs mb-1">Entry Gate</div>
        <ProgressBar
          value={approvalRate}
          max={100}
          color="bg-green"
          label={`${approvalRate.toFixed(0)}%`}
        />
        <div className="flex justify-between text-xs mt-1">
          <span className="text-green">{ai.approved ?? 0} approved</span>
          <span className="text-red">{ai.rejected ?? 0} rejected</span>
        </div>

        {(ai.consecutive_losses ?? 0) >= 2 && (
          <>
            <div className="border-t border-border my-1.5" />
            <div className="flex justify-between items-center text-xs">
              <span className="text-amber">Loss Streak</span>
              <span className="text-red font-bold">
                {ai.consecutive_losses}
              </span>
            </div>
          </>
        )}

        {ai.ai_pos_managed > 0 && (
          <>
            <div className="border-t border-border my-1.5" />
            <div className="text-text-dim text-xs mb-1">Position Mgmt</div>
            <div className="grid grid-cols-2 gap-x-2 text-xs">
              <StatRow label="Evals" value={ai.ai_pos_managed} />
              <StatRow label="Holds" value={ai.ai_pos_holds} />
              <StatRow label="Sells" value={ai.ai_pos_sells} />
              <StatRow label="Adjusts" value={ai.ai_pos_adjusts} />
            </div>
            {ai.last_pos_action && (
              <div className="text-text-dim text-xs mt-1 truncate">
                Last: {ai.last_pos_action}
              </div>
            )}
          </>
        )}
      </div>
    </Card>
  );
}
