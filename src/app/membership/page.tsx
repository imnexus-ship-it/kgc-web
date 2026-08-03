import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import NewMemberForm from "@/components/forms/NewMemberForm";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Become a Member",
  description: `Take the next step and become a member of ${churchInfo.name}.`,
};

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Take the Next Step"
        title="Become a Member"
        description={`We're excited that you're considering membership at ${churchInfo.name}. Fill out the form below to get started.`}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Become a Member" }]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div>
            <SectionHeading eyebrow="Why Join" title="What Membership Means" />
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              [Placeholder — replace with a verified explanation of what
              church membership involves at {churchInfo.name}, including any
              membership classes or next steps.]
            </p>
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-grey-light bg-white p-6 sm:p-8">
              <NewMemberForm />
            </div>
          </div>
        </div>
      </Reveal>
    </>
  );
}
