"use client";

import { useRef, useEffect } from "react";
import { useLogs } from "@/lib/hooks/use-logs";
import { cn } from "@/lib/utils";

const AI_KEYWORDS = ["ai:", "decision:", "confidence:", "approve", "reject", "skip"];
const ERROR_KEYWORDS = ["error", "warning", "traceback", "exception"];

function matchesFilter(msg: string, filter?: string): boolean {
  const lower = msg.toLowerCase();
  if (!filter) return true;
  if (filter === "ai") return AI_KEYWORDS.some((k) => lower.includes(k));
  if (filter === "errors") return ERROR_KEYWORDS.some((k) => lower.includes(k));
  return true;
}

const LEVEL_COLORS: Record<string, string> = {
  error: "text-red",
  warning: "text-amber",
  success: "text-green",
  info: "text-text-primary",
  debug: "text-text-dim",
};

export function LogsPanel({ filter }: { filter?: "ai" | "errors" }) {
  const { data } = useLogs(200);
  const endRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoScroll = useRef(true);

  useEffect(() => {
    if (autoScroll.current && endRef.current) {
      endRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [data]);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
    autoScroll.current = atBottom;
  };

  const filtered = (data || []).filter((e) => matchesFilter(e.msg, filter));

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="h-full overflow-y-auto p-2 font-mono text-xs"
    >
      {filtered.map((entry, i) => {
        const time = entry.ts?.split("T")[1]?.split(".")[0] || "";
        const color = LEVEL_COLORS[entry.level] || "text-text-muted";
        return (
          <div key={`${entry.ts}-${i}`} className="py-0.5 leading-tight">
            <span className="text-text-dim mr-2">{time}</span>
            <span className={cn(color)}>{entry.msg}</span>
          </div>
        );
      })}
      <div ref={endRef} />
    </div>
  );
}
