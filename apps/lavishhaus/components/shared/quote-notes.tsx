import { ListChecks, Ruler } from "lucide-react";

import type { QuoteNotes as Notes } from "@/content/quote-notes";

export function QuoteNotes({ notes }: { notes: Notes }) {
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
        </div>
      ))}
    </div>
  );
}
