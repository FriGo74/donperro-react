"use client";

import { cn } from "@/lib/utils";

export function Card({
  title,
  children,
  className,
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-bg-card border border-border rounded-md overflow-hidden",
        className
      )}
    >
      {title && (
        <div className="px-3 py-1.5 border-b border-border text-text-dim text-xs uppercase tracking-wider">
          {title}
        </div>
      )}
      <div className="px-3 py-2">{children}</div>
    </div>
  );
}
