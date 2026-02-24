"use client";

import { useSettings } from "@/lib/hooks/use-settings";
import { useBotStatus } from "@/lib/hooks/use-bot-status";
import { Card } from "@/components/shared/Card";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { cn, formatPct } from "@/lib/utils";

function CoinRow({
  name,
  h1,
  h4,
}: {
  name: string;
  h1?: number;
  h4?: number;
}) {
  const colorFor = (v?: number) =>
    v == null
      ? "text-text-dim"
      : v > 0.5
      ? "text-green"
      : v < -0.5
      ? "text-red"
      : "text-text-muted";
  return (
    <div className="flex items-center justify-between text-xs py-0.5">
      <span className="text-text-muted w-8">{name}</span>
      <span className={cn("w-16 text-right", colorFor(h1))}>
        {formatPct(h1)}
      </span>
      <span className={cn("w-16 text-right", colorFor(h4))}>
        {formatPct(h4)}
      </span>
    </div>
  );
}

export function RegimeWidget() {
  const { data: settings } = useSettings();
  const { data: status } = useBotStatus();

  if (!settings) {
    return (
      <Card title="Regime">
        <div className="text-text-dim text-xs">Loading...</div>
      </Card>
    );
  }

  const regime = settings.regime || "UNKNOWN";
  const regimeColor =
    regime.includes("UP") || regime === "TRENDING_UP"
      ? "text-green"
      : regime.includes("DOWN") || regime === "TRENDING_DOWN"
      ? "text-red"
      : regime === "HIGH_VOLATILITY"
      ? "text-amber"
      : "text-text-muted";

  return (
    <Card title="Regime">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-text-dim text-xs">Trend</span>
          <span className={cn("font-bold text-xs uppercase", regimeColor)}>
            {regime.replace(/_/g, " ")}
          </span>
        </div>

        <div className="border-t border-border my-1.5" />

        <div className="flex items-center justify-between text-xs text-text-dim mb-0.5">
          <span className="w-8" />
          <span className="w-16 text-right">1h</span>
          <span className="w-16 text-right">4h</span>
        </div>
        <CoinRow name="BTC" h1={settings.btc_1h} h4={settings.btc_4h} />
        <CoinRow name="ETH" h1={settings.eth_1h} h4={settings.eth_4h} />
        <CoinRow name="SOL" h1={settings.sol_1h} h4={settings.sol_4h} />
        <CoinRow name="XRP" h1={settings.xrp_1h} h4={settings.xrp_4h} />

        <div className="border-t border-border my-1.5" />

        <div className="flex justify-between items-center text-xs">
          <span className="text-text-dim">Positions</span>
          <span className="text-text-primary">
            {settings.positions_list?.length ?? 0}/{status?.max_positions ?? 0}
          </span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-text-dim">Trades</span>
          <span className="text-text-primary">
            {settings.daily_trade_count ?? 0}/{status?.max_trades ?? 0}
          </span>
        </div>

        {settings.wyckoff_phase && (
          <>
            <div className="border-t border-border my-1.5" />
            <div className="flex justify-between items-center text-xs">
              <span className="text-text-dim">Wyckoff</span>
              <span className="text-purple text-xs uppercase">
                {settings.wyckoff_phase}
              </span>
            </div>
          </>
        )}

        <div className="border-t border-border my-1.5" />
        <div className="text-xs text-text-dim mb-1">Context Score</div>
        <ProgressBar
          value={settings.context_score ?? 0}
          max={100}
          color={
            settings.context_score > 60
              ? "bg-green"
              : settings.context_score > 30
              ? "bg-amber"
              : "bg-red"
          }
        />
      </div>
    </Card>
  );
}
