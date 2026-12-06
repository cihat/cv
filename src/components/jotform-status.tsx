"use client";

import { useEffect, useState } from "react";

export function JotformStatus({ lastDay, email }: { lastDay: string; email: string }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    setLeaving(new Date() < new Date(`${lastDay}T23:59:59+03:00`));
  }, [lastDay]);

  const label = new Date(`${lastDay}T12:00:00+03:00`).toLocaleDateString("en-US", { month: "long", day: "numeric" });

  return (
    <a
      href={`mailto:${email}`}
      className="tone-green inline-flex items-center gap-2 rounded-full bg-tone py-1.5 pl-2.5 pr-3.5 text-sm text-tone-ink transition-opacity hover:opacity-85 print:py-0.5 print:pl-1.5 print:pr-2 print:text-[9.5px]"
    >
      <span className="size-2 rounded-full bg-current print:size-1.5" />
      <strong className="font-semibold">Open to new roles</strong>
      {leaving ? <span className="opacity-80">· last day at Jotform {label}</span> : null}
    </a>
  );
}
