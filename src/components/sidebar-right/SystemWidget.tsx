"use client";

import { useSystem } from "@/lib/hooks/use-system";
import { Card } from "@/components/shared/Card";
import { StatRow } from "@/components/shared/StatRow";
import { formatDuration } from "@/lib/utils";

export function SystemWidget() {
  const { data } = useSystem();

  return (
    <Card title="System">
      <div className="space-y-1">
        <StatRow
          label="Uptime"
          value={formatDuration(data?.uptime_seconds ?? 0)}
        />
        <StatRow
          label="Memory"
          value={`${(data?.memory_mb ?? 0).toFixed(0)} MB`}
        />
      </div>
    </Card>
  );
}
