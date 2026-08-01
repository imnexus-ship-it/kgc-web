import type { NavLink } from "@/types";
import { sermonPlatforms } from "./sermons";

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Kingdom Grace Chapel", href: "/about" },
      { label: "Our History", href: "/about/history" },
      { label: "Vision, Mission & Values", href: "/about/vision" },
      { label: "What We Believe", href: "/about/beliefs" },
      { label: "Church Leadership", href: "/leadership" },
    ],
  },
  { label: "Ministries", href: "/ministries" },
  { label: "Branches", href: "/branches" },
  {
    label: "Sermons",
    href: "/sermons",
    children: [
      { label: "Sermon Library", href: "/sermons" },
      { label: "YouTube Sermons", href: sermonPlatforms.youtube.url, external: true },
      { label: "Facebook Sermons", href: sermonPlatforms.facebook.url, external: true },
      { label: "Watch Live", href: "/watch-live" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Give", href: "/give" },
  { label: "Contact", href: "/contact" },
];

export const footerQuickLinks: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Ministries", href: "/ministries" },
  { label: "Branches", href: "/branches" },
  { label: "Events", href: "/events" },
  { label: "I'm New", href: "/new-here" },
  { label: "Become a Member", href: "/membership" },
  { label: "Give", href: "/give" },
];

export const footerLegalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export const footerConnectLinks: NavLink[] = [
  { label: "Prayer Request", href: "/prayer-request" },
  { label: "Testimonies", href: "/testimonies" },
  { label: "Contact Us", href: "/contact" },
];

export const footerMessagesLinks: NavLink[] = [
  { label: "Sermons", href: "/sermons" },
  { label: "Watch Live", href: "/watch-live" },
  { label: "YouTube", href: sermonPlatforms.youtube.url, external: true },
  { label: "Facebook", href: sermonPlatforms.facebook.url, external: true },
];
