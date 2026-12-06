"use client";

import { useEffect, useState } from "react";

export function JotformStatus({ lastDay }: { lastDay: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(new Date() < new Date(`${lastDay}T23:59:59+03:00`));
  }, [lastDay]);

  if (!visible) return null;

  const label = new Date(`${lastDay}T12:00:00+03:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  return (
    <span className="inline-flex items-center gap-2 text-sm text-ink-2">
      <span className="size-2 rounded-full bg-brand" />
      Last day at Jotform: {label}
    </span>
  );
}
