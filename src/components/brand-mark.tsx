import type { ReactElement } from "react";

import { cn } from "@/lib/utils";

// The AuditDock mark: a checked document on an ink tile.
export function BrandMark({ className }: { readonly className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7 shrink-0", className)}>
      <rect width="32" height="32" rx="6" className="fill-ink" />
      <path
        d="M8 9h11l5 5v9H8z"
        fill="none"
        strokeWidth="2"
        strokeLinejoin="round"
        className="stroke-ink-foreground"
      />
      <path
        d="M12 17.5l3 3 5.5-6"
        fill="none"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-[oklch(0.72_0.1_195)]"
      />
    </svg>
  );
}
