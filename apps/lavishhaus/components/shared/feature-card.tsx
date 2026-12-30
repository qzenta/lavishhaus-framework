import type { LucideIcon } from "lucide-react";

/** Tinted card with a gold edge; icon beside the text on phones. */
export function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex h-full gap-4 border-l-2 border-gold bg-card p-5 sm:flex-col sm:border-t-2 sm:border-l-0 sm:p-6">
      <span className="flex size-11 shrink-0 items-center justify-center bg-cocoa text-gold-muted">
        <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-heading text-lg text-charcoal">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
