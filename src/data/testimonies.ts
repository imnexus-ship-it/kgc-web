import type { Testimony } from "@/types";

/**
 * TESTIMONIES — currently empty.
 *
 * No testimony has been verified and consented for publication yet, so
 * this array intentionally contains no records. Do not add placeholder or
 * invented testimonies here — the Testimonies page and homepage section
 * automatically show a polished empty state whenever this array is empty,
 * and switch to the full listing the moment real entries are added below.
 *
 * HOW TO ADD A VERIFIED TESTIMONY LATER
 * -----------------------------------
 * Add a new object to the array following the `Testimony` type, e.g.:
 *
 * {
 *   id: "t1",
 *   name: "Verified name, or omit and set isAnonymous: true",
 *   excerpt: "A short, verified, consented quote.",
 *   fullText: "The full verified, consented testimony.",
 *   isAnonymous: false,
 *   dateSubmitted: "2026-04-12",
 * }
 *
 * Only add a testimony once it has been verified and the submitter has
 * consented to publication. Do not invent any of these fields.
 */
export const testimonies: Testimony[] = [];
