"use client";

import { useAccount } from "@/lib/hooks/use-account";
import { Card } from "@/components/shared/Card";
import { StatRow } from "@/components/shared/StatRow";
import { PnlBadge } from "@/components/shared/PnlBadge";
import { formatUsd, pnlColor } from "@/lib/utils";

export function AccountWidget() {
  const { data } = useAccount();

  if (!data) {
    return (
      <Card title="Account">
        <div className="text-text-dim text-xs">Loading...</div>
      </Card>
    );
  }

  return (
    <Card title="Account">
      <div className="space-y-1">
        <StatRow
          label="Balance"
          value={formatUsd(data.balance)}
          valueClass="text-text-primary font-bold"
        />
        <StatRow
          label="Free"
          value={formatUsd(data.free_balance)}
        />

        <div className="border-t border-border my-1.5" />

        <div className="flex justify-between items-center py-0.5">
          <span className="text-text-dim">Today PnL</span>
          <PnlBadge value={data.today_pnl} prefix="$" />
        </div>
        <div className="flex justify-between items-center py-0.5">
          <span className="text-text-dim">Realized</span>
          <PnlBadge value={data.realized_pnl} prefix="$" />
        </div>
        <div className="flex justify-between items-center py-0.5">
          <span className="text-text-dim">Open PnL</span>
          <PnlBadge value={data.open_pnl} prefix="$" />
        </div>

        <div className="border-t border-border my-1.5" />

        <StatRow
          label="Win Rate"
          value={`${(data.win_rate ?? 0).toFixed(1)}%`}
          valueClass={data.win_rate > 45 ? "text-green" : "text-red"}
        />
        <StatRow
          label="W/L"
          value={`${data.total_wins}/${data.total_losses}`}
        />
        <StatRow
          label="Streak"
          value={
            data.consecutive_losses > 0
              ? `${data.consecutive_losses}L`
              : "0"
          }
          valueClass={
            data.consecutive_losses >= 3
              ? "text-red font-bold"
              : data.consecutive_losses > 0
              ? "text-amber"
              : "text-green"
          }
        />

        <div className="border-t border-border my-1.5" />

        <div className="flex justify-between items-center py-0.5">
          <span className="text-text-dim">All-time</span>
          <PnlBadge value={data.total_pnl} prefix="$" />
        </div>
        <div className="flex justify-between items-center py-0.5">
          <span className="text-text-dim">Best</span>
          <span className={pnlColor(data.best_trade ?? 0)}>
            {formatUsd(data.best_trade)}
          </span>
        </div>
        <div className="flex justify-between items-center py-0.5">
          <span className="text-text-dim">Worst</span>
          <span className={pnlColor(data.worst_trade ?? 0)}>
            {formatUsd(data.worst_trade)}
          </span>
        </div>
        <StatRow
          label="Max DD"
          value={`${(data.max_drawdown ?? 0).toFixed(1)}%`}
          valueClass="text-red"
        />
      </div>
    </Card>
  );
}
