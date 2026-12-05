import type { Verdict } from "./summary";

export interface PastAudit {
  readonly id: string;
  readonly date: string;
  readonly bundleName: string;
  readonly counterparty: string;
  readonly documents: number;
  readonly verdict: Verdict;
  readonly critical: number;
  readonly warning: number;
  /** The sample bundle whose full results can be opened; absent for summary-only rows. */
  readonly bundleId?: string;
}

/** Sample audit log. Counts for the two openable rows equal their bundles' findings. */
export const PAST_AUDITS: ReadonlyArray<PastAudit> = [
  {
    id: "AD-2026-1207",
    date: "2 Dec 2026",
    bundleName: "Knitwear to Hamburg — LC DC-HAM-2026-004417",
    counterparty: "Nordhafen Textil GmbH",
    documents: 5,
    verdict: "blocked",
    critical: 3,
    warning: 3,
    bundleId: "rmg",
  },
  {
    id: "AD-2026-1198",
    date: "24 Nov 2026",
    bundleName: "Fabric purchase — PO MKC-2611-0382",
    counterparty: "Padma Fabrics & Dyeing Ltd.",
    documents: 3,
    verdict: "blocked",
    critical: 2,
    warning: 2,
    bundleId: "local",
  },
  {
    id: "AD-2026-1184",
    date: "17 Nov 2026",
    bundleName: "Polo shirts to Rotterdam — LC RTM-26-118205",
    counterparty: "Maasland Apparel B.V.",
    documents: 5,
    verdict: "ready",
    critical: 0,
    warning: 0,
  },
  {
    id: "AD-2026-1171",
    date: "9 Nov 2026",
    bundleName: "Denim trousers to Barcelona — LC BCN-26-770031",
    counterparty: "Tejidos Llevant S.L.",
    documents: 4,
    verdict: "review",
    critical: 0,
    warning: 2,
  },
  {
    id: "AD-2026-1160",
    date: "3 Nov 2026",
    bundleName: "Sewing thread purchase — PO MKC-2610-0347",
    counterparty: "Karnaphuli Thread Mills Ltd.",
    documents: 3,
    verdict: "ready",
    critical: 0,
    warning: 0,
  },
  {
    id: "AD-2026-1142",
    date: "26 Oct 2026",
    bundleName: "Hooded sweatshirts to Gdansk — LC GDN-26-402917",
    counterparty: "Baltyk Odziez Sp. z o.o.",
    documents: 5,
    verdict: "blocked",
    critical: 1,
    warning: 1,
  },
];
