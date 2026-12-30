"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, MessageCircle, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { budgetRanges } from "@/content/enquiry-options";
import { colours, spaceTypeChoices, type BuilderType } from "@/content/builder";
import { plannerHref } from "@/content/room-planner";
import { BRIEF_KEY, briefLines, briefWhatsapp, emptyBrief, type Brief } from "@/lib/brief";
import { whatsappHref } from "@/lib/contact-links";
import { cn } from "@/lib/utils";
import type { CatalogImage } from "@/types/catalog";

const steps = ["Piece", "Look", "Size", "Colour", "Details"];

function PhotoOption({
  label,
  image,
  selected,
  onSelect,
}: {
  label: string;
  image: CatalogImage;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "relative block w-full overflow-hidden border-2 bg-cocoa text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal",
        selected ? "border-walnut" : "border-transparent"
      )}
    >
      <span className="relative block aspect-square">
        <Image
          src={image.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 220px, 45vw"
          placeholder={image.blurDataURL ? "blur" : "empty"}
          blurDataURL={image.blurDataURL}
          style={{ objectPosition: image.position }}
          className="object-cover"
        />
      </span>
      {selected ? (
        <span className="absolute top-2 right-2 flex size-8 items-center justify-center bg-gold text-warm-black">
          <Check className="size-5" aria-hidden="true" />
        </span>
      ) : null}
      <span className={cn("block min-h-12 px-3 py-2.5 text-sm leading-snug font-medium", selected ? "bg-gold text-warm-black" : "bg-cocoa text-ivory")}>
        {label}
      </span>
    </button>
  );
}

function Chip({ selected, onSelect, children }: { selected: boolean; onSelect: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "flex min-h-12 items-center gap-2 border px-4 py-2 text-left text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        selected ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/40 bg-ivory text-charcoal hover:bg-sand"
      )}
    >
      {children}
    </button>
  );
}

function Question({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="font-heading text-xl text-charcoal">{title}</legend>
      {hint ? <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{hint}</p> : null}
      <div className="mt-3">{children}</div>
    </fieldset>
  );
}

/** Five short steps that end in a filled-in quote form or a ready WhatsApp message. */
export function PieceBuilder({ types }: { types: BuilderType[] }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [typeId, setTypeId] = useState("");
  const [brief, setBrief] = useState<Brief>(emptyBrief);
  const topRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const type = types.find((t) => t.id === typeId);
  const last = steps.length - 1;
  const set = (patch: Partial<Brief>) => setBrief((b) => ({ ...b, ...patch }));
  /** Tapping a chosen option again clears it. */
  const toggle = (key: "like" | "pattern" | "colour" | "covering" | "spaceType" | "budgetRange", value: string) =>
    setBrief((b) => ({ ...b, [key]: b[key] === value ? "" : value }));
  const size = (label: string) => brief.sizes.find((s) => s.label === label)?.value ?? "";
  const setSize = (label: string, value: string) =>
    setBrief((b) => ({ ...b, sizes: b.sizes.map((s) => (s.label === label ? { ...s, value } : s)) }));

  useEffect(() => {
    if (!moved.current) return;
    topRef.current?.focus({ preventScroll: true });
    topRef.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const goTo = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const chooseType = (next: BuilderType) => {
    if (next.id !== typeId) {
      setTypeId(next.id);
      setBrief((b) => ({
        ...b,
        type: next.label,
        collection: next.collection,
        like: "",
        pattern: "",
        covering: "",
        sizes: next.sizes.map(({ label }) => ({ label, value: "" })),
      }));
    }
    goTo(1);
  };

  const restart = () => {
    setTypeId("");
    setBrief(emptyBrief);
    goTo(0);
  };

  const toForm = () => {
    try {
      window.sessionStorage.setItem(BRIEF_KEY, JSON.stringify(brief));
    } catch {
      // Storage blocked: the form opens empty, and WhatsApp still carries everything.
    }
    router.push("/quote?brief=1");
  };

  const summary = briefLines(brief);
  const actions = (
    <div className="grid gap-3">
      <button
        type="button"
        onClick={toForm}
        className="flex h-13 items-center justify-center gap-2 bg-gold px-4 text-sm font-medium text-warm-black hover:bg-gold-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
      >
        Continue to the quote form
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
      <a
        href={whatsappHref(briefWhatsapp(brief))}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-13 items-center justify-center gap-2 bg-[#25D366] px-4 text-sm font-medium text-warm-black hover:bg-[#1fbd5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        Send on WhatsApp with photos
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:gap-8">
      <div
        ref={topRef}
        tabIndex={-1}
        aria-label={`Step ${step + 1} of ${steps.length}: ${steps[step]}`}
        role="group"
        className="scroll-mt-24 border-t-2 border-gold bg-card p-4 outline-none sm:p-8 lg:col-span-2"
      >
        <ol className="flex gap-1.5">
          {steps.map((name, index) => (
            <li key={name} className="flex-1">
              <button
                type="button"
                disabled={index > 0 && !type}
                onClick={() => goTo(index)}
                aria-current={index === step ? "step" : undefined}
                className="block w-full pt-1 pb-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span className={cn("block h-1.5", index <= step ? "bg-gold" : "bg-clay")} />
                <span className={cn("mt-1.5 block text-xs", index === step ? "font-semibold text-charcoal" : "text-muted-foreground")}>
                  {name}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-5 space-y-8">
          {step === 0 || !type ? (
            <Question title="What are we making?" hint="Pick the closest. You can change it later.">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {types.map((option) => (
                  <PhotoOption
                    key={option.id}
                    label={option.label}
                    image={option.image}
                    selected={option.id === typeId}
                    onSelect={() => chooseType(option)}
                  />
                ))}
              </div>
            </Question>
          ) : null}

          {step === 1 && type ? (
            <>
              {type.patterns.length > 0 ? (
                <Question title="Any upholstery pattern you like?" hint="Close-ups from real pieces. Skip it if you're not sure.">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {type.patterns.map((option) => (
                      <PhotoOption
                        key={option.name}
                        label={option.name}
                        image={option.image}
                        selected={brief.pattern === option.name}
                        onSelect={() => toggle("pattern", option.name)}
                      />
                    ))}
                  </div>
                </Question>
              ) : null}
              {type.looks.length > 0 ? (
                <Question title="Is one of these close?" hint="It gives us a starting point. Yours can be different.">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {type.looks.map((option) => (
                      <PhotoOption
                        key={option.name}
                        label={option.name}
                        image={option.image}
                        selected={brief.like === option.name}
                        onSelect={() => toggle("like", option.name)}
                      />
                    ))}
                  </div>
                </Question>
              ) : (
                <Question title="Describe it in a line or two" hint="What is it for, and what should it look like?">
                  <Textarea aria-label="Describe the piece" value={brief.notes} maxLength={800} onChange={(e) => set({ notes: e.target.value })} />
                </Question>
              )}
            </>
          ) : null}

          {step === 2 && type ? (
            <>
              {type.sizes
                .filter((field) => field.options)
                .map((field) => (
                  <Question key={field.label} title={field.label}>
                    <div className="flex flex-wrap gap-2">
                      {field.options?.map((option) => (
                        <Chip
                          key={option}
                          selected={size(field.label) === option}
                          onSelect={() => setSize(field.label, size(field.label) === option ? "" : option)}
                        >
                          {option}
                        </Chip>
                      ))}
                    </div>
                  </Question>
                ))}
              <Question title="Measurements" hint="In centimetres. Rough is fine, and you can leave any of them out.">
                <div className="grid gap-4 sm:grid-cols-3">
                  {type.sizes
                    .filter((field) => !field.options)
                    .map((field) => (
                      <label key={field.label} className="block text-sm font-medium text-charcoal">
                        {field.label} (cm)
                        <Input
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={3000}
                          className="mt-1.5"
                          value={size(field.label).replace(" cm", "")}
                          onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
                            setSize(field.label, digits ? `${digits} cm` : "");
                          }}
                        />
                      </label>
                    ))}
                </div>
                {plannerHref(type.collection) ? (
                  <Link
                    href={plannerHref(type.collection) ?? ""}
                    target="_blank"
                    className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-walnut underline underline-offset-4"
                  >
                    Not sure it fits? Try the room planner
                    <span className="sr-only"> (opens in a new tab)</span>
                  </Link>
                ) : null}
              </Question>
              <Question title="Where is it for?">
                <div className="flex flex-wrap gap-2">
                  {spaceTypeChoices.map((option) => (
                    <Chip key={option.value} selected={brief.spaceType === option.value} onSelect={() => toggle("spaceType", option.value)}>
                      {option.label}
                    </Chip>
                  ))}
                </div>
              </Question>
            </>
          ) : null}

          {step === 3 && type ? (
            <>
              <Question title="Which colour are you leaning to?" hint="A direction is enough. We'll confirm what's available with your quote.">
                <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
                  {colours.map((colour) => (
                    <Chip key={colour.name} selected={brief.colour === colour.name} onSelect={() => toggle("colour", colour.name)}>
                      <span aria-hidden="true" className="size-7 shrink-0 border border-charcoal/30" style={{ background: colour.swatch }} />
                      {colour.name}
                    </Chip>
                  ))}
                </div>
              </Question>
              <Question title="And the covering or finish?">
                <div className="flex flex-wrap gap-2">
                  {type.coverings.map((option) => (
                    <Chip key={option} selected={brief.covering === option} onSelect={() => toggle("covering", option)}>
                      {option}
                    </Chip>
                  ))}
                </div>
              </Question>
            </>
          ) : null}

          {step === last && type ? (
            <>
              <Question title="Budget range (optional)" hint="It helps us suggest something that suits. We quote every piece individually.">
                <div className="flex flex-wrap gap-2">
                  {budgetRanges.map((option) => (
                    <Chip key={option} selected={brief.budgetRange === option} onSelect={() => toggle("budgetRange", option)}>
                      {option}
                    </Chip>
                  ))}
                </div>
              </Question>
              <Question title="Is there a date you need it by? (optional)" hint="We'll confirm timing in your quote.">
                <Input aria-label="Needed by" maxLength={60} placeholder="For example: before March" value={brief.neededBy} onChange={(e) => set({ neededBy: e.target.value })} />
              </Question>
              <Question title="Anything else? (optional)">
                <Textarea aria-label="Anything else" maxLength={800} value={brief.notes} onChange={(e) => set({ notes: e.target.value })} />
              </Question>
            </>
          ) : null}
        </div>

        {type && step > 0 ? (
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              className="flex h-13 items-center gap-2 border border-charcoal/40 px-5 text-sm font-medium text-charcoal hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back
            </button>
            {step < last ? (
              <button
                type="button"
                onClick={() => goTo(step + 1)}
                className="flex h-13 flex-1 items-center justify-center gap-2 bg-charcoal px-5 text-sm font-medium text-ivory hover:bg-warm-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:flex-none sm:px-10"
              >
                Next: {steps[step + 1].toLowerCase()}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      <aside
        aria-label="Your piece so far"
        className={cn("tufted self-start border-t-2 border-gold bg-cocoa p-5 text-ivory sm:p-7 lg:sticky lg:top-24", !type && "max-lg:hidden")}
      >
        <h2 className="font-heading text-xl">Your piece so far</h2>
        {type ? (
          <>
            <dl className="mt-3">
              {summary.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[40%_1fr] gap-3 border-b border-ivory/15 py-2 text-sm">
                  <dt className="text-ivory/75">{label}</dt>
                  <dd className="[overflow-wrap:anywhere]">
                    {label === "For" ? spaceTypeChoices.find((s) => s.value === value)?.label ?? value : value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-5">{actions}</div>
            <button
              type="button"
              onClick={restart}
              className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-ivory/85 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Start again
            </button>
          </>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-ivory/85">
            Pick a piece to begin. Your choices build up here, and nothing is sent until you send it.
          </p>
        )}
      </aside>
    </div>
  );
}
