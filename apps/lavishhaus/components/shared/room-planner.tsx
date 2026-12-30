"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Check as CheckIcon, MessageCircle, RotateCw, TriangleAlert, X } from "lucide-react";
import { useState } from "react";

import { RoomDrawing } from "@/components/shared/room-drawing";
import { Input } from "@/components/ui/input";
import { mattresses, plannerTypes } from "@/content/room-planner";
import { BRIEF_KEY, briefWhatsapp, emptyBrief, type Brief } from "@/lib/brief";
import { whatsappHref } from "@/lib/contact-links";
import { doorCheck, planRoom, readCm, type Level, type PlanType } from "@/lib/fit";
import { cn } from "@/lib/utils";

const verdicts: Record<Level, { title: string; icon: typeof CheckIcon; className: string }> = {
  good: { title: "Yes, it fits comfortably", icon: CheckIcon, className: "bg-[#2f5d3a] text-ivory" },
  tight: { title: "It fits, but it's tight", icon: TriangleAlert, className: "bg-gold text-warm-black" },
  no: { title: "It doesn't fit as drawn", icon: X, className: "bg-[#8c2f22] text-ivory" },
};

type Fields = { roomWidth: string; roomLength: string; width: string; depth: string; height: string; opposite: string };

const chip = (selected: boolean) =>
  cn(
    "min-h-11 border px-3.5 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
    selected ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/40 bg-ivory text-charcoal hover:bg-sand"
  );

export function RoomPlanner({ start }: { start: PlanType }) {
  const router = useRouter();
  const [typeId, setTypeId] = useState<PlanType>(start);
  const type = plannerTypes.find((t) => t.id === typeId) ?? plannerTypes[0];
  const [fields, setFields] = useState<Fields>(type.example);
  const [door, setDoor] = useState("");
  const [corner, setCorner] = useState(false);

  const set = (key: keyof Fields, value: string) => setFields((f) => ({ ...f, [key]: value }));
  const chooseType = (id: PlanType) => {
    const next = plannerTypes.find((t) => t.id === id);
    if (!next || id === typeId) return;
    setTypeId(id);
    setFields(next.example);
    setCorner(false);
  };

  const roomWidth = readCm(fields.roomWidth);
  const roomLength = readCm(fields.roomLength);
  const width = readCm(fields.width);
  const depth = readCm(fields.depth);
  const height = type.heightLabel ? readCm(fields.height) : null;
  const opposite = type.oppositeLabel ? readCm(fields.opposite) ?? 0 : 0;
  const doorWidth = readCm(door);

  const input =
    roomWidth && roomLength && width && depth
      ? { type: typeId, roomWidth, roomLength, width, depth, opposite, corner: Boolean(type.corner) && corner }
      : null;
  const plan = input ? planRoom(input) : null;
  const throughDoor = type.heightLabel && plan && height && doorWidth && width && depth ? doorCheck(doorWidth, [width, depth, height]) : null;
  const verdict = plan ? verdicts[plan.level] : null;

  const field = (key: keyof Fields, label: string, optional = false) => (
    <label key={key} className="block text-sm font-medium text-charcoal">
      {label} (cm)
      <Input
        type="text"
        inputMode="numeric"
        maxLength={4}
        className="mt-1.5"
        placeholder={optional ? "Optional" : undefined}
        value={fields[key]}
        aria-invalid={!optional && readCm(fields[key]) === null}
        onChange={(e) => set(key, e.target.value.replace(/\D/g, ""))}
      />
    </label>
  );

  const brief: Brief = {
    ...emptyBrief,
    type: type.briefType,
    collection: type.collection,
    sizes: input
      ? [
          { label: "Room", value: `${input.roomWidth} x ${input.roomLength} cm` },
          { label: "Planned size", value: `${input.width} x ${input.depth}${height ? ` x ${height}` : ""} cm` },
          { label: "Door width", value: doorWidth && type.heightLabel ? `${doorWidth} cm` : "" },
          { label: "Room planner says", value: verdict?.title ?? "" },
        ]
      : [],
  };
  const toForm = () => {
    try {
      window.sessionStorage.setItem(BRIEF_KEY, JSON.stringify(brief));
    } catch {
      // Storage blocked: the form opens empty, and WhatsApp still carries the plan.
    }
    router.push("/quote?brief=1");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-5 lg:gap-8">
      <div className="space-y-6 border-t-2 border-gold bg-card p-4 sm:p-8 lg:col-span-2">
        <fieldset>
          <legend className="font-heading text-xl text-charcoal">What are you planning?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {plannerTypes.map((option) => (
              <button key={option.id} type="button" aria-pressed={option.id === typeId} onClick={() => chooseType(option.id)} className={chip(option.id === typeId)}>
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-heading text-xl text-charcoal">Your room</legend>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{type.roomHint}</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {field("roomWidth", "Width")}
            {field("roomLength", "Length")}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-heading text-xl text-charcoal">The piece</legend>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {typeId === "bed"
              ? "These are mattress sizes. The frame and headboard add to them, so use the full size if you know it."
              : "We start with an ordinary example size, not a particular piece. Change it to yours."}
          </p>
          {typeId === "bed" ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {mattresses.map((m) => {
                const selected = fields.width === m.width && fields.depth === m.depth;
                return (
                  <button key={m.name} type="button" aria-pressed={selected} onClick={() => setFields((f) => ({ ...f, width: m.width, depth: m.depth }))} className={chip(selected)}>
                    {m.name}
                  </button>
                );
              })}
            </div>
          ) : null}
          <div className="mt-3 grid grid-cols-2 gap-3">
            {field("width", type.widthLabel)}
            {field("depth", type.depthLabel)}
            {type.oppositeLabel ? field("opposite", type.oppositeLabel, true) : null}
            {type.heightLabel ? field("height", type.heightLabel, true) : null}
            {type.heightLabel ? (
              <label className="block text-sm font-medium text-charcoal">
                Narrowest door (cm)
                <Input type="text" inputMode="numeric" maxLength={4} className="mt-1.5" placeholder="Optional" value={door} onChange={(e) => setDoor(e.target.value.replace(/\D/g, ""))} />
              </label>
            ) : null}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => setFields((f) => ({ ...f, roomWidth: f.roomLength, roomLength: f.roomWidth }))} className={cn(chip(false), "flex items-center gap-2")}>
              <RotateCw className="size-4" aria-hidden="true" />
              Use the other wall
            </button>
            {type.corner ? (
              <button type="button" aria-pressed={corner} onClick={() => setCorner((c) => !c)} className={chip(corner)}>
                Push into the corner
              </button>
            ) : null}
          </div>
          {doorWidth && type.heightLabel && !height ? (
            <p className="mt-3 text-sm text-muted-foreground">Add the {type.heightLabel.toLowerCase()} to check it against the door.</p>
          ) : null}
        </fieldset>
        {verdict ? (
          <a
            href="#drawing"
            className={cn(
              "sticky bottom-3 z-10 flex min-h-12 items-center gap-2.5 px-4 text-sm font-medium shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden",
              verdict.className
            )}
          >
            <verdict.icon className="size-5 shrink-0" aria-hidden="true" />
            <span className="flex-1">{verdict.title}</span>
            <span className="underline underline-offset-4">See the drawing</span>
          </a>
        ) : null}
      </div>

      <div id="drawing" className="scroll-mt-24 border-t-2 border-gold bg-cocoa text-ivory lg:col-span-3 lg:self-start">
        {plan && input && verdict ? (
          <>
            <p role="status" className={cn("flex items-center gap-3 px-4 py-3.5 font-heading text-xl sm:px-8", verdict.className)}>
              <verdict.icon className="size-6 shrink-0" aria-hidden="true" />
              {verdict.title}
            </p>
            <div className="tufted p-4 sm:p-8">
              <RoomDrawing input={input} plan={plan} />
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {[...plan.checks, ...(throughDoor ? [throughDoor] : [])].map((check) => (
                  <li key={check.label} className="border-l-4 border-gold bg-warm-black/50 p-3.5">
                    <p className="flex items-baseline justify-between gap-3 text-sm text-ivory/80">
                      {check.label}
                      {check.gap >= 0 ? <span className="shrink-0 font-heading text-xl text-gold-muted">{check.gap} cm</span> : null}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">{check.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <p role="status" className="p-6 leading-relaxed sm:p-8">
            Fill in the width and length of the room and the piece, in whole centimetres, to see the drawing.
          </p>
        )}
        <div className="grid gap-3 px-4 pb-5 sm:grid-cols-2 sm:px-8 sm:pb-8">
          <button
            type="button"
            onClick={toForm}
            className="flex h-13 items-center justify-center gap-2 bg-gold px-4 text-sm font-medium text-warm-black hover:bg-gold-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
          >
            Quote me with this plan
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <a
            href={whatsappHref(briefWhatsapp(brief))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-13 items-center justify-center gap-2 bg-[#25D366] px-4 text-sm font-medium text-warm-black hover:bg-[#1fbd5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Send it on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
