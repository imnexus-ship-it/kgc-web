import type { Ministry } from "@/types";

/**
 * MINISTRIES — currently empty.
 *
 * No ministry has been verified yet, so this array intentionally contains
 * no records. Do not add placeholder or invented ministries here — the
 * Ministries page and homepage section automatically show a polished empty
 * state whenever this array is empty, and switch to the full listing the
 * moment real entries are added below.
 *
 * HOW TO ADD A VERIFIED MINISTRY LATER
 * -----------------------------------
 * Add a new object to the array following the `Ministry` type, e.g.:
 *
 * {
 *   slug: "childrens-ministry",
 *   name: "Children's Ministry",              // verified name
 *   image: "/images/ministries/children.jpg",
 *   shortDescription: "A verified one-line summary.",
 *   overview: "A verified overview of the ministry's approach.",
 *   mission: "A verified mission statement.",
 *   activities: ["Verified activity 1", "Verified activity 2"],
 *   meetingInfo: "Verified meeting day/time, once supplied",
 *   gallery: ["/images/ministries/children.jpg"],
 *   upcomingProgrammes: [],
 * }
 *
 * Only add a ministry once its name, description and activities have been
 * verified. Do not invent any of these fields.
 */
export const ministries: Ministry[] = [];

/**
 * Ministry category names for the homepage teaser row only — just labels,
 * not full Ministry records. Link to the general /ministries directory
 * rather than an individual slug, since none of these has a verified
 * detail page yet.
 */
export const ministryCategoryNames = [
  "Children's Ministry",
  "Youth Ministry",
  "Women's Ministry",
  "Men's Ministry",
  "Music Ministry",
  "Missions & Evangelism",
];
