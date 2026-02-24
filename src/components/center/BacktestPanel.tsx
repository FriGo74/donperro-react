"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import useSWR from "swr";
import { cn } from "@/lib/utils";
import { fetcher, postJson, ENDPOINTS } from "@/lib/api";
import { pnlColor, formatUsd, formatPct } from "@/lib/utils";
import type { BacktestStatus, BacktestResults } from "@/lib/types";

export function BacktestPanel() {
  // Form state
  const [symbol, setSymbol] = useState("BTCUSDT");
  const [days, setDays] = useState(14);
  const [tp, setTp] = useState("");
  const [sl, setSl] = useState("");
  const [sweep, setSweep] = useState(false);
  const [walkForward, setWalkForward] = useState(false);

  // Running state
  const [running, setRunning] = useState(false);
  const [applying, setApplying] = useState(false);

  // Auto-scroll
  const outputRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const autoScroll = useRef(true);

  // Poll status every 1s while running
  const { data: status } = useSWR<BacktestStatus>(
    running ? ENDPOINTS.backtestStatus : null,
    fetcher,
    { refreshInterval: 1000 }
  );

  // Poll results (once on mount + when run finishes)
  const { data: results, mutate: mutateResults } = useSWR<BacktestResults>(
    ENDPOINTS.backtestResults,
    fetcher,
    { refreshInterval: 0 }
  );

  // Detect run completion
  useEffect(() => {
    if (running && status && !status.running) {
      setRunning(false);
      mutateResults();
    }
  }, [running, status, mutateResults]);

  // Auto-scroll output
  useEffect(() => {
    if (autoScroll.current && endRef.current) {
      endRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [status?.last_lines]);

  const handleScroll = () => {
    const el = outputRef.current;
    if (!el) return;
    autoScroll.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
  };

  const handleRun = useCallback(async () => {
    const body: Record<string, unknown> = {
      symbol,
      days,
      sweep,
      walk_forward: walkForward,
    };
    if (tp) body.tp = parseFloat(tp);
    if (sl) body.sl = parseFloat(sl);

    await postJson(ENDPOINTS.backtestRun, body);
    setRunning(true);
    autoScroll.current = true;
  }, [symbol, days, tp, sl, sweep, walkForward]);

  const handleApply = async () => {
    setApplying(true);
    await postJson(ENDPOINTS.backtestApply, {});
    setApplying(false);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = results?.data as Record<string, any> | null;

  return (
    <div className="flex flex-col h-full">
      {/* Config bar */}
      <div className="flex flex-wrap items-center gap-2 px-3 py-2 border-b border-border">
        <label className="text-text-dim text-xs">Symbol</label>
        <input
          type="text"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value.toUpperCase())}
          className="bg-bg-hover text-text-primary text-xs px-2 py-1 rounded border border-border w-24"
        />
        <label className="text-text-dim text-xs">Days</label>
        <input
          type="number"
          value={days}
          onChange={(e) => setDays(parseInt(e.target.value) || 14)}
          className="bg-bg-hover text-text-primary text-xs px-2 py-1 rounded border border-border w-16"
          min={1}
          max={90}
        />
        <label className="text-text-dim text-xs">TP%</label>
        <input
          type="text"
          value={tp}
          onChange={(e) => setTp(e.target.value)}
          placeholder="auto"
          className="bg-bg-hover text-text-primary text-xs px-2 py-1 rounded border border-border w-14"
        />
        <label className="text-text-dim text-xs">SL%</label>
        <input
          type="text"
          value={sl}
          onChange={(e) => setSl(e.target.value)}
          placeholder="auto"
          className="bg-bg-hover text-text-primary text-xs px-2 py-1 rounded border border-border w-14"
        />

        <label className="flex items-center gap-1 text-xs text-text-muted cursor-pointer">
          <input
            type="checkbox"
            checked={sweep}
            onChange={(e) => setSweep(e.target.checked)}
            className="accent-green"
          />
          Sweep
        </label>
        <label className="flex items-center gap-1 text-xs text-text-muted cursor-pointer">
          <input
            type="checkbox"
            checked={walkForward}
            onChange={(e) => setWalkForward(e.target.checked)}
            className="accent-green"
          />
          Walk-Forward
        </label>

        <button
          onClick={handleRun}
          disabled={running}
          className={cn(
            "px-3 py-1 text-xs rounded font-medium ml-auto",
            running
              ? "bg-amber/20 text-amber cursor-wait"
              : "bg-green/20 text-green hover:bg-green/30"
          )}
        >
          {running
            ? `Running... (${status?.lines ?? 0} lines)`
            : "Run Backtest"}
        </button>
      </div>

      {/* Command display */}
      {status?.command && (
        <div className="px-3 py-1 border-b border-border text-text-dim text-[10px] font-mono truncate">
          $ {status.command}
        </div>
      )}

      {/* Live output */}
      <div
        ref={outputRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto min-h-0 p-2 font-mono text-xs"
        style={{ maxHeight: data ? "200px" : undefined }}
      >
        {status?.last_lines?.map((line, i) => (
          <div
            key={i}
            className={cn(
              "leading-5",
              line.includes("ERROR") && "text-red",
              line.includes("WIN") && "text-green",
              line.includes("LOSS") && "text-red",
              line.includes("===") && "text-blue font-bold",
              !line.includes("ERROR") &&
                !line.includes("WIN") &&
                !line.includes("LOSS") &&
                !line.includes("===") &&
                "text-text-muted"
            )}
          >
            {line}
          </div>
        ))}
        {status?.error && (
          <div className="text-red font-bold mt-2">Error: {status.error}</div>
        )}
        {!status?.last_lines?.length && !running && (
          <div className="text-text-dim py-4 text-center">
            Configure parameters above and click Run Backtest
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Results */}
      {data && (
        <div className="border-t border-border px-3 py-2 space-y-2">
          {/* Summary stats */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            <Stat label="Trades" value={String(data.trades ?? "-")} />
            <Stat
              label="Win Rate"
              value={formatPct(data.win_rate as number)}
              color={
                (data.win_rate as number) >= 50 ? "text-green" : "text-red"
              }
            />
            <Stat
              label="PnL"
              value={formatUsd(data.pnl as number)}
              color={pnlColor(data.pnl as number)}
            />
            <Stat
              label="Per Trade"
              value={formatUsd(data.per_trade as number)}
              color={pnlColor(data.per_trade as number)}
            />
            <Stat
              label="Max DD"
              value={formatUsd(data.max_drawdown as number)}
              color="text-red"
            />
            <Stat
              label="Avg Hold"
              value={`${Math.round((data.avg_hold_minutes as number) ?? 0)}m`}
            />
          </div>

          {/* Exit breakdown */}
          {data.exit_breakdown && (
            <div className="flex flex-wrap gap-1">
              {Object.entries(data.exit_breakdown).map(([reason, info]: [string, any]) => (
                <span
                  key={reason}
                  className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-mono",
                    info.pnl >= 0
                      ? "bg-green/10 text-green"
                      : "bg-red/10 text-red"
                  )}
                >
                  {reason}: {info.count} ({formatUsd(info.pnl)})
                </span>
              ))}
            </div>
          )}

          {/* Apply button */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleApply}
              disabled={applying}
              className="px-3 py-1 text-xs bg-purple/20 text-purple rounded hover:bg-purple/30 disabled:opacity-50"
            >
              {applying ? "Applying..." : "Apply to Live Bot"}
            </button>
            {data.symbol && (
              <span className="text-text-dim text-[10px]">
                Best params for {data.symbol} ({data.days_tested}d)
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <span className="text-text-dim">
      {label}:{" "}
      <span className={color ?? "text-text-primary"}>{value}</span>
    </span>
  );
}
