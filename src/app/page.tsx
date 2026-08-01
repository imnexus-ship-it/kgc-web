import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import WelcomeSection from "@/components/home/WelcomeSection";
import ServiceTimesSection from "@/components/home/ServiceTimesSection";
import LatestSermonSection from "@/components/home/LatestSermonSection";
import UpcomingEventsSection from "@/components/home/UpcomingEventsSection";
import AboutSection from "@/components/home/AboutSection";
import VisionMissionSection from "@/components/home/VisionMissionSection";
import MinistriesSection from "@/components/home/MinistriesSection";
import BranchesSection from "@/components/home/BranchesSection";
import TestimoniesSection from "@/components/home/TestimoniesSection";
import PrayerCTASection from "@/components/home/PrayerCTASection";
import GivingSection from "@/components/home/GivingSection";
import NewsletterSection from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to Kingdom Grace Chapel — a Christ-centred family in Ghana where lives are transformed, faith is strengthened and people are equipped to fulfil their God-given purpose.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="space-y-24 lg:space-y-32">
        <WelcomeSection />
        <ServiceTimesSection />
        <LatestSermonSection />
        <UpcomingEventsSection />
        <AboutSection />
        <VisionMissionSection />
        <MinistriesSection />
        <BranchesSection />
        <TestimoniesSection />
        <PrayerCTASection />
        <GivingSection />
        <NewsletterSection />
      </div>
    </>
  );
}
