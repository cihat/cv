"use client";

import { DownloadIcon } from "lucide-react";

async function exportPdf() {
  await Promise.all(
    Array.from(document.images)
      .filter((image) => !image.complete)
      .map((image) => new Promise((resolve) => image.addEventListener("load", resolve, { once: true }))),
  );
  window.print();
}

export function PrintButton({ floating = false }: { floating?: boolean }) {
  const style = floating
    ? "fixed bottom-6 right-6 z-40 h-11 rounded-full bg-ink px-5 text-sm font-medium text-paper shadow-[0_8px_24px_rgba(0,0,0,0.16)] hover:opacity-90 active:scale-[0.98]"
    : "h-9 rounded-lg border border-hairline px-3 text-sm font-medium text-ink-2 hover:bg-raised hover:text-ink";
  return (
    <button
      type="button"
      onClick={exportPdf}
      className={`inline-flex items-center gap-2 transition-[background-color,color,opacity,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand print:hidden ${style}`}
    >
      <DownloadIcon className="size-4" strokeWidth={1.75} />
      Export CV as PDF
    </button>
  );
}
