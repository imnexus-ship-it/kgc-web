import type { ChurchEvent } from "@/types";

/**
 * EVENTS — currently empty.
 *
 * No event has been verified yet, so this array intentionally contains no
 * records. Do not add placeholder or invented events here — the Events
 * page and homepage section automatically show a polished empty state
 * whenever this array is empty, and switch to the full listing the moment
 * real entries are added below.
 *
 * HOW TO ADD A VERIFIED EVENT LATER
 * -----------------------------------
 * Add a new object to the array following the `ChurchEvent` type, e.g.:
 *
 * {
 *   slug: "annual-thanksgiving-service",
 *   title: "Annual Thanksgiving Service",  // verified title
 *   image: "/images/events/thanksgiving.jpg",
 *   startDate: "2026-08-16",               // verified ISO date
 *   time: "10:00 AM – 1:00 PM",            // verified display time
 *   venue: "Kingdom Grace Chapel — Headquarters",
 *   description: "A verified summary of the event.",
 *   category: "Worship",                   // one of the EventCategory options
 *   contactPerson: "Verified contact name, once supplied",
 * }
 *
 * Only add an event once its title, date, time, venue and description have
 * been verified. Do not invent any of these fields.
 */
export const events: ChurchEvent[] = [];

export const eventCategories = Array.from(
  new Set(events.map((e) => e.category))
);
