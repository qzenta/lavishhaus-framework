"use client";

import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface FilterItem {
  id: string;
  group: string;
  card: ReactNode;
}

const FIRST = 8;

/** Room chips over a grid of pieces. The cards themselves are rendered on the server. */
export function PieceFilter({
  groups,
  items,
  filler,
}: {
  groups: { id: string; label: string }[];
  items: FilterItem[];
  /** Takes the last place when a room has an odd number of pieces. */
  filler: ReactNode;
}) {
  const [group, setGroup] = useState("all");
  const [all, setAll] = useState(false);
  const matching = group === "all" ? items : items.filter((item) => item.group === group);
  const visible = all || group !== "all" ? matching : matching.slice(0, FIRST);

  return (
    <div>
      <div role="group" aria-label="Filter by room" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {[{ id: "all", label: "All pieces" }, ...groups].map((option) => {
          const selected = option.id === group;
          const count = option.id === "all" ? items.length : items.filter((i) => i.group === option.id).length;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setGroup(option.id)}
              className={cn(
                "h-11 shrink-0 border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                selected
                  ? "border-charcoal bg-charcoal text-ivory"
                  : "border-charcoal/40 bg-card text-charcoal hover:bg-sand"
              )}
            >
              {option.label} <span className={selected ? "text-ivory/75" : "text-muted-foreground"}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {items.length} pieces
      </p>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {visible.map((item) => (
          <li key={item.id}>{item.card}</li>
        ))}
        {visible.length % 2 === 1 ? <li>{filler}</li> : null}
      </ul>
      {visible.length < matching.length ? (
        <button
          type="button"
          onClick={() => setAll(true)}
          className="mt-5 h-12 w-full border border-charcoal/50 bg-card text-sm font-medium text-charcoal hover:bg-charcoal hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto sm:px-10"
        >
          Show all {matching.length} pieces
        </button>
      ) : null}
    </div>
  );
}
