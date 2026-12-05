export type Severity = "critical" | "warning" | "pass";

export type FixLanguage = "en" | "bn";

export type DocumentKind =
  | "Letter of Credit"
  | "Purchase Order"
  | "Commercial Invoice"
  | "Packing List"
  | "Bill of Lading"
  | "Delivery Challan";

export interface TradeDocument {
  readonly id: string;
  readonly kind: DocumentKind;
  readonly fileName: string;
  readonly language: "EN" | "বাংলা" | "EN + বাংলা";
  readonly pages: number;
  /** "native" is the free text fast-path for clean digital PDFs; "model" is the self-hosted extraction model. */
  readonly extraction: "native" | "model";
  /** Extraction confidence, 0 to 100. */
  readonly confidence: number;
}

export interface FindingSide {
  readonly documentId: string;
  readonly label: string;
  readonly value: string;
  /** Latin-script form of a Bangla value, for the PDF report whose built-in font has no Bangla glyphs. */
  readonly latinValue?: string;
  /** The line of the source document the value was read from. */
  readonly snippet: string;
  /** The part of `value` that differs from the other side. */
  readonly highlight?: string;
}

export interface Finding {
  readonly id: string;
  readonly severity: Severity;
  readonly title: string;
  readonly rule: string;
  readonly explanation: string;
  readonly left: FindingSide;
  readonly right: FindingSide;
  readonly fix: Readonly<Record<FixLanguage, ReadonlyArray<string>>>;
  /** Money exposed by this finding, in the bundle's risk currency. Zero for a pass. */
  readonly amountAtRisk: number;
}

export interface TradeBundle {
  readonly id: string;
  readonly name: string;
  /** The label of the button that loads this sample. */
  readonly loadLabel: string;
  readonly reference: string;
  readonly buyer: string;
  readonly seller: string;
  readonly route: string;
  readonly goods: string;
  readonly value: string;
  readonly auditedOn: string;
  readonly riskCurrency: "USD" | "BDT";
  readonly riskLabel: string;
  readonly secondsTaken: number;
  readonly documents: ReadonlyArray<TradeDocument>;
  readonly findings: ReadonlyArray<Finding>;
}
