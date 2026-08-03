import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${churchInfo.name}.`,
};

const sections = [
  { title: "Information We Collect", body: "[Placeholder — describe what personal information is collected through forms on this website, such as names, contact details and prayer requests.]" },
  { title: "How We Use Your Information", body: "[Placeholder — describe how submitted information is used, e.g. to respond to enquiries, process registrations, or send newsletters.]" },
  { title: "Cookies", body: "[Placeholder — describe cookie usage on this site, consistent with the cookie notice shown to visitors.]" },
  { title: "Data Sharing", body: "[Placeholder — describe whether and how information is shared with third parties, if at all.]" },
  { title: "Your Rights", body: "[Placeholder — describe how a visitor can request access to, correction of, or deletion of their data.]" },
  { title: "Contact Us", body: `If you have questions about this policy, please contact us at ${churchInfo.contact.email}.` },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description="[Placeholder — this page must be reviewed and completed with verified, legally accurate content before launch.]"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-xl text-primary-dark">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.body}</p>
            </div>
          ))}
          <p className="text-xs text-text-muted">
            Last updated: [Placeholder date]
          </p>
        </div>
      </Reveal>
    </>
  );
}
