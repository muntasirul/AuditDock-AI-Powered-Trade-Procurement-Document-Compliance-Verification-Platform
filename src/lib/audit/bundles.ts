import { LOCAL_PROCUREMENT_BUNDLE } from "./fixtures/local-procurement";
import { RMG_EXPORT_BUNDLE } from "./fixtures/rmg-export";
import type { Finding, TradeBundle } from "./types";

export const SAMPLE_BUNDLES: ReadonlyArray<TradeBundle> = [
  RMG_EXPORT_BUNDLE,
  LOCAL_PROCUREMENT_BUNDLE,
];

export function findBundle(bundleId: string): TradeBundle | undefined {
  return SAMPLE_BUNDLES.find((bundle) => bundle.id === bundleId);
}

export function findFinding(bundle: TradeBundle, findingId: string): Finding | undefined {
  return bundle.findings.find((finding) => finding.id === findingId);
}
