import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import WelcomeMessageSection from "@/components/home/WelcomeMessageSection";
import VisionMissionSection from "@/components/home/VisionMissionSection";
import HomeDashboardSection from "@/components/home/HomeDashboardSection";
import MinistriesSection from "@/components/home/MinistriesSection";
import BranchesSection from "@/components/home/BranchesSection";
import PrayerCTASection from "@/components/home/PrayerCTASection";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to Kingdom Grace Chapel — a Christ-centred family in Ghana where lives are transformed, faith is strengthened and people are equipped to fulfil their God-given purpose.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <WelcomeMessageSection />
      <VisionMissionSection />
      <HomeDashboardSection />
      <MinistriesSection />
      <BranchesSection />
      <PrayerCTASection />
    </>
  );
}
