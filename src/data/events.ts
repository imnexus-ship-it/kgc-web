import type { ChurchEvent } from "@/types";

/**
 * Events. All entries below are structural placeholders — replace
 * with verified upcoming and past programme details.
 */
export const events: ChurchEvent[] = [
  {
    slug: "annual-thanksgiving-service",
    title: "Annual Thanksgiving Service",
    image: "/images/events/event-1.svg",
    startDate: "2026-08-16",
    time: "Time to be confirmed",
    venue: "Kingdom Grace Chapel — Headquarters",
    description:
      "[Placeholder description — replace with verified event details.]",
    category: "Worship",
    contactPerson: "[Placeholder contact person]",
  },
  {
    slug: "youth-conference",
    title: "Youth Conference",
    image: "/images/events/event-2.svg",
    startDate: "2026-09-05",
    endDate: "2026-09-06",
    time: "Time to be confirmed",
    venue: "Kingdom Grace Chapel — Headquarters",
    description:
      "[Placeholder description — replace with verified event details.]",
    category: "Youth",
    contactPerson: "[Placeholder contact person]",
  },
  {
    slug: "community-outreach-day",
    title: "Community Outreach Day",
    image: "/images/events/event-3.svg",
    startDate: "2026-09-19",
    time: "Time to be confirmed",
    venue: "[Placeholder venue]",
    description:
      "[Placeholder description — replace with verified event details.]",
    category: "Outreach",
    contactPerson: "[Placeholder contact person]",
  },
  {
    slug: "prayer-and-fasting-week",
    title: "Prayer & Fasting Week",
    image: "/images/events/event-4.svg",
    startDate: "2026-10-05",
    endDate: "2026-10-11",
    time: "Details to be confirmed",
    venue: "Kingdom Grace Chapel — Headquarters",
    description:
      "[Placeholder description — replace with verified event details.]",
    category: "Prayer",
    contactPerson: "[Placeholder contact person]",
  },
];

export const eventCategories = Array.from(
  new Set(events.map((e) => e.category))
);
