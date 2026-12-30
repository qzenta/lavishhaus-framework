import { Factory, MessageCircle, PenTool, ReceiptText } from "lucide-react";

// Each pillar states only what's on file (docs/lavishhaus-facts.md).
const pillars = [
  {
    icon: Factory,
    title: "Made by MicWood Furnitures",
    description: "The manufacturer behind each piece.",
  },
  {
    icon: PenTool,
    title: "Custom sizes and coverings",
    description: "From a different colour to a full built-in wall.",
  },
  {
    icon: ReceiptText,
    title: "Quote first, no obligation",
    description: "Priced for your piece before you commit.",
  },
  {
    icon: MessageCircle,
    title: "Quote on WhatsApp",
    description: "Send a photo or an idea.",
  },
];

export function BrandPillars() {
  return (
    <section className="border-y border-gold/30 bg-charcoal" aria-label="Why Lavish Haus">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {pillars.map((pillar) => (
          <li
            key={pillar.title}
            className="flex flex-col gap-2 border-ivory/10 px-4 py-5 odd:border-r sm:flex-row sm:gap-4 sm:px-6 lg:border-r lg:px-8 lg:py-7 lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
          >
            <pillar.icon className="size-6 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <p className="font-heading text-[0.95rem] leading-snug text-ivory">{pillar.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-ivory/75">{pillar.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
