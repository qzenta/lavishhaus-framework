"use client";

import { useSyncExternalStore } from "react";

import { QuoteForm } from "@/components/shared/quote-form";
import { collections } from "@/content/collections";
import { budgetRanges, spaceTypes } from "@/content/enquiry-options";
import { BRIEF_KEY, briefMessage, parseBrief } from "@/lib/brief";

const subscribe = () => () => {};
const readBrief = () => {
  try {
    return window.sessionStorage.getItem(BRIEF_KEY);
  } catch {
    return null; // Storage blocked: the form simply starts empty.
  }
};

/**
 * The quote form, opened with the choices from the "build your piece" helper.
 * They live in this tab only, so the form is mounted again once they are read:
 * the dropdowns drop values that are set on them after mounting.
 */
export function BriefQuoteForm() {
  const brief = parseBrief(useSyncExternalStore(subscribe, readBrief, () => null));
  if (!brief) return <QuoteForm />;
  return (
    <QuoteForm
      key="brief"
      start={{
        message: briefMessage(brief),
        collection: collections.some((c) => c.slug === brief.collection) ? brief.collection : undefined,
        spaceType: spaceTypes.includes(brief.spaceType) ? brief.spaceType : undefined,
        budgetRange: budgetRanges.includes(brief.budgetRange) ? brief.budgetRange : undefined,
      }}
    />
  );
}
