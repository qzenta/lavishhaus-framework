import Link from "next/link";
import { ArrowRight, ListChecks, Ruler } from "lucide-react";

import type { QuoteNotes as Notes } from "@/content/quote-notes";

export function QuoteNotes({ notes, planner }: { notes: Notes; planner?: string | null }) {
  const groups = [
    { icon: Ruler, title: "Measure first", items: notes.measure },
    { icon: ListChecks, title: "Worth telling us", items: notes.mention },
  ];
  return (
    <div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="flex items-center gap-2.5 font-heading text-xl text-ivory">
            <group.icon className="size-5 text-gold" strokeWidth={1.75} aria-hidden="true" />
            {group.title}
          </h3>
          <ul className="mt-3 space-y-2">
            {group.items.map((item) => (
              <li key={item} className="border-l-2 border-gold/60 pl-3 leading-relaxed text-ivory/85">
                {item}
              </li>
            ))}
          </ul>
          {planner && group.icon === Ruler ? (
            <Link
              href={planner}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold-muted underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-gold"
            >
              See if it fits your room
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      ))}
    </div>
  );
}
