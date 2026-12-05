import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import type { ReactElement } from "react";

import type { Severity } from "@/lib/audit/types";
import { cn } from "@/lib/utils";

const BADGE_CLASS: Readonly<Record<Severity, string>> = {
  critical: "bg-critical text-status-foreground",
  warning: "bg-warning text-status-foreground",
  pass: "bg-pass text-status-foreground",
};

export const SEVERITY_TEXT_CLASS: Readonly<Record<Severity, string>> = {
  critical: "text-critical",
  warning: "text-warning",
  pass: "text-pass",
};

export const SEVERITY_SOFT_CLASS: Readonly<Record<Severity, string>> = {
  critical: "bg-critical-soft",
  warning: "bg-warning-soft",
  pass: "bg-pass-soft",
};

export function SeverityIcon({
  severity,
  className,
}: {
  readonly severity: Severity;
  readonly className?: string;
}): ReactElement {
  const classes = cn("size-4 shrink-0", SEVERITY_TEXT_CLASS[severity], className);
  if (severity === "critical") {
    return <XCircle className={classes} aria-hidden="true" />;
  }
  if (severity === "warning") {
    return <AlertTriangle className={classes} aria-hidden="true" />;
  }
  return <CheckCircle2 className={classes} aria-hidden="true" />;
}

export function SeverityBadge({ severity }: { readonly severity: Severity }): ReactElement {
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center self-start rounded-sm px-1.5 font-mono text-[0.65rem] font-semibold tracking-wider uppercase",
        BADGE_CLASS[severity],
      )}
    >
      {severity}
    </span>
  );
}
