import { Link } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";

const NAV_CLASS =
  "border-b-2 border-transparent py-1 text-sm text-muted-foreground transition-colors hover:text-foreground";
const NAV_ACTIVE = { className: "border-primary text-foreground" };

export function SiteHeader(): ReactElement {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          <BrandMark />
          AuditDock
        </Link>
        <nav aria-label="Main" className="flex min-w-0 flex-1 items-center gap-5 overflow-x-auto">
          <Link to="/workbench" className={NAV_CLASS} activeProps={NAV_ACTIVE}>
            Workbench
          </Link>
          <Link to="/history" className={NAV_CLASS} activeProps={NAV_ACTIVE}>
            History
          </Link>
          <Link to="/about" className={NAV_CLASS} activeProps={NAV_ACTIVE}>
            About
          </Link>
        </nav>
        <Button asChild size="sm" className="hidden sm:inline-flex">
          <Link to="/workbench">Open Workbench</Link>
        </Button>
      </div>
    </header>
  );
}

export function SiteFooter(): ReactElement {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 pb-20 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>AuditDock — built by team NSU_TriAudit, North South University.</p>
        <p className="flex gap-4">
          <a
            className="underline underline-offset-4 hover:text-foreground"
            href="https://github.com/muntasirul/AuditDock-AI-Powered-Trade-Procurement-Document-Compliance-Verification-Platform"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <span>MIT License</span>
        </p>
      </div>
    </footer>
  );
}
