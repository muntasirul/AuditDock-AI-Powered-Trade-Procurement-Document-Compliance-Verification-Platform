import { FileText, Play, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import type { ReactElement } from "react";

import { Button } from "@/components/ui/button";
import { SAMPLE_BUNDLES } from "@/lib/audit/bundles";
import type { TradeBundle } from "@/lib/audit/types";
import { cn } from "@/lib/utils";

interface UploadPanelProps {
  readonly bundle: TradeBundle | undefined;
  readonly ownFiles: ReadonlyArray<string>;
  readonly onPickSample: (bundleId: string) => void;
  readonly onAddFiles: (names: ReadonlyArray<string>) => void;
  readonly onClear: () => void;
  readonly onRun: () => void;
}

function DocumentRows({ bundle }: { readonly bundle: TradeBundle }): ReactElement {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {bundle.documents.map((item) => (
        <li
          key={item.id}
          className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-2.5"
        >
          <FileText className="size-4 text-muted-foreground" aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{item.kind}</p>
            <p className="truncate font-mono text-xs text-muted-foreground">{item.fileName}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-xs">
            <span className="rounded-sm border border-border px-1.5 py-0.5">{item.language}</span>
            <span className="hidden text-muted-foreground sm:inline">
              {item.pages} {item.pages === 1 ? "page" : "pages"}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function UploadPanel({
  bundle,
  ownFiles,
  onPickSample,
  onAddFiles,
  onClear,
  onRun,
}: UploadPanelProps): ReactElement {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setDragging] = useState(false);

  const addFiles = (files: FileList | null): void => {
    if (files !== null && files.length > 0) {
      onAddFiles(Array.from(files, (file) => file.name).slice(0, 4));
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <section aria-labelledby="upload-heading" className="flex flex-col gap-4">
        <h2 id="upload-heading" className="text-lg font-semibold">
          1. Add a document bundle
        </h2>
        <button
          type="button"
          className={cn(
            "flex flex-col items-center gap-2 rounded-md border border-dashed border-input bg-card px-6 py-10 text-center transition-colors hover:border-primary",
            isDragging ? "border-primary bg-accent" : "",
          )}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => {
            setDragging(false);
          }}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            addFiles(event.dataTransfer.files);
          }}
        >
          <Upload className="size-6 text-primary" aria-hidden="true" />
          <span className="text-sm font-medium">Drop 2–4 related trade documents here</span>
          <span className="text-xs text-muted-foreground">
            PDF or scan, English or বাংলা — LC, PO, invoice, packing list, B/L, challan
          </span>
        </button>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,image/*"
          className="sr-only"
          aria-label="Choose trade documents"
          onChange={(event) => {
            addFiles(event.target.files);
            event.target.value = "";
          }}
        />
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Or try a sample
          </p>
          {SAMPLE_BUNDLES.map((sample) => (
            <Button
              key={sample.id}
              type="button"
              variant={bundle?.id === sample.id ? "default" : "outline"}
              className="h-auto justify-start py-2.5 text-left whitespace-normal"
              onClick={() => {
                onPickSample(sample.id);
              }}
            >
              {sample.loadLabel}
            </Button>
          ))}
        </div>
      </section>

      <section aria-labelledby="bundle-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2 id="bundle-heading" className="text-lg font-semibold">
            2. Check what is loaded
          </h2>
          {bundle === undefined && ownFiles.length === 0 ? null : (
            <Button type="button" variant="ghost" size="sm" onClick={onClear}>
              <X className="size-3.5" aria-hidden="true" />
              Clear
            </Button>
          )}
        </div>

        {bundle === undefined ? null : (
          <>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4">
              <div className="col-span-2">
                <dt className="text-xs text-muted-foreground">Bundle</dt>
                <dd className="font-medium">{bundle.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Reference</dt>
                <dd className="font-mono text-xs">{bundle.reference}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Value</dt>
                <dd className="font-mono text-xs">{bundle.value}</dd>
              </div>
            </dl>
            <DocumentRows bundle={bundle} />
          </>
        )}

        {bundle === undefined && ownFiles.length > 0 ? (
          <>
            <ul className="divide-y divide-border border-y border-border">
              {ownFiles.map((name) => (
                <li
                  key={name}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 py-2.5"
                >
                  <FileText className="size-4 text-muted-foreground" aria-hidden="true" />
                  <span className="truncate font-mono text-xs">{name}</span>
                </li>
              ))}
            </ul>
            <p className="rounded-md border border-warning bg-warning-soft px-3 py-2 text-sm">
              This preview cannot read your own documents yet, and nothing was uploaded. Load a
              sample bundle to see a full audit.
            </p>
          </>
        ) : null}

        {bundle === undefined && ownFiles.length === 0 ? (
          <p className="ruled-paper min-h-40 rounded-md border border-border px-4 py-[7px] text-sm leading-8 text-muted-foreground">
            No documents yet. Load a sample bundle to see how an audit works.
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" size="lg" disabled={bundle === undefined} onClick={onRun}>
            <Play className="size-4" aria-hidden="true" />
            Run Compliance Audit
          </Button>
          <p className="text-xs text-muted-foreground">
            Documents are deleted automatically one hour after an audit.
          </p>
        </div>
      </section>
    </div>
  );
}
