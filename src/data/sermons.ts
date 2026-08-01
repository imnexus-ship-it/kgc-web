import type { Sermon } from "@/types";

/**
 * VERIFIED SERMON ARCHIVE PLATFORMS.
 *
 * Kingdom Grace Chapel's historical sermon broadcasts and livestreams
 * currently live on YouTube and Facebook. Until individual sermons are
 * added to this website (see below), these are the platforms visitors
 * are directed to.
 */
export const sermonPlatforms = {
  youtube: {
    name: "YouTube",
    label: "Watch on YouTube",
    description:
      "Explore sermons, worship services and previous broadcasts from Kingdom Grace Chapel on YouTube.",
    url: "https://www.youtube.com/@KGCHQ",
  },
  facebook: {
    name: "Facebook",
    label: "Watch on Facebook",
    description:
      "Watch previous Kingdom Grace Chapel sermon broadcasts and ministry messages on Facebook.",
    url: "https://web.facebook.com/R.S.OPrinciples/",
  },
};

/**
 * SERMON LIBRARY — currently empty.
 *
 * No individual sermon has been verified yet, so this array intentionally
 * contains no records. Do not add placeholder or invented sermons here —
 * the Sermons page automatically shows a polished empty state (directing
 * visitors to YouTube/Facebook) whenever this array is empty, and switches
 * to the full searchable library the moment real entries are added below.
 *
 * HOW TO ADD A VERIFIED SERMON LATER
 * -----------------------------------
 * Add a new object to the array following the `Sermon` type, e.g.:
 *
 * {
 *   id: "2026-06-07-walking-in-grace",
 *   slug: "walking-in-grace",
 *   title: "Walking in Grace",
 *   speaker: "Bishop-Elect Dr. Seth Nana Opoku",
 *   date: "2026-06-07",           // verified date of the message
 *   scripture: "Ephesians 2:8–9", // verified scripture reference
 *   series: "Foundations of Faith",
 *   description: "A short, verified summary of the message.",
 *   thumbnail: "/images/sermons/walking-in-grace.jpg",
 *   platform: "youtube",          // "youtube" | "facebook" | "other"
 *   videoUrl: "https://www.youtube.com/watch?v=XXXXXXXXXXX", // exact video URL, once supplied
 *   featured: true,                // optional — highlights it at the top of the library
 *   duration: "58 min",            // optional
 * }
 *
 * Only add a sermon once its title, speaker, date, scripture and a valid
 * video/audio URL have been verified. Do not invent any of these fields.
 */
export const sermons: Sermon[] = [];

export const sermonSeries = Array.from(
  new Set(sermons.map((s) => s.series).filter(Boolean))
) as string[];

export const sermonSpeakers = Array.from(
  new Set(sermons.map((s) => s.speaker))
);

export const sermonYears = Array.from(
  new Set(sermons.map((s) => new Date(s.date).getFullYear().toString()))
);

export const bibleBooks = Array.from(
  new Set(sermons.map((s) => s.bibleBook).filter(Boolean))
) as string[];
