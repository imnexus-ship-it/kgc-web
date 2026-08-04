import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for ${churchInfo.name}.`,
};

const sections = [
  { title: "Acceptance of Terms", body: "[Placeholder — describe the terms under which visitors may use this website.]" },
  { title: "Use of Content", body: "[Placeholder — describe permitted and prohibited uses of the site's text, images and sermon media.]" },
  { title: "Event Registration & Giving", body: "[Placeholder — describe any terms relating to event registrations, donations, and refunds, once finance policies are confirmed.]" },
  { title: "Limitation of Liability", body: "[Placeholder — describe the church's liability limitations regarding website use.]" },
  { title: "Changes to These Terms", body: "[Placeholder — describe how and when these terms may be updated.]" },
  { title: "Contact Us", body: `If you have questions about these terms, please contact us at ${churchInfo.contact.email}.` },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms and Conditions"
        description="[Placeholder — this page must be reviewed and completed with verified, legally accurate content before launch.]"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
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
