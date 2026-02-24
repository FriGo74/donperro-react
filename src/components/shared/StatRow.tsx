"use client";

export function StatRow({
  label,
  value,
  valueClass,
}: {
  label: string;
  value: string | number;
  valueClass?: string;
}) {
  return (
    <div className="flex justify-between items-center py-0.5">
      <span className="text-text-dim">{label}</span>
      <span className={valueClass || "text-text-primary"}>{value}</span>
    </div>
  );
}
