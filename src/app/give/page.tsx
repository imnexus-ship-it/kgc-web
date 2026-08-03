import type { Metadata } from "next";
import { Gift, Smartphone, Landmark, Globe2, ShieldCheck, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { churchInfo } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Give",
  description: "Support the mission and ministry of Kingdom Grace Chapel through giving.",
};

const supported = [
  "Weekly worship gatherings and church operations",
  "Ministry programmes for children, youth, women and men",
  "Missions and evangelism across Ghana",
  "Community outreach and support for those in need",
  "Facilities and church development",
];

const methods = [
  { icon: Smartphone, title: "Mobile Money", description: "[Placeholder — mobile money details will be published once verified.]" },
  { icon: Landmark, title: "Bank Transfer", description: "[Placeholder — bank account details will be published once verified.]" },
  { icon: Globe2, title: "International Giving", description: "[Placeholder — international giving instructions will be published once verified.]" },
];

export default function GivePage() {
  return (
    <>
      <PageHero
        eyebrow="Give"
        title="Partner With Us Through Giving"
        description="“Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.” — 2 Corinthians 9:7"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Give" }]}
      />

      <Reveal as="section" className="py-20 sm:py-28">
        <div className="container-app grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Why We Give" title="Giving as an Act of Worship" />
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              Giving is one of the ways we worship God and partner together
              in the mission of {churchInfo.name}. Every gift, whatever the
              size, helps us reach more people with the Gospel and serve our
              community with excellence.
            </p>

            <h3 className="mt-10 font-display text-xl text-primary-dark">
              What Your Giving Supports
            </h3>
            <ul className="mt-4 space-y-3">
              {supported.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-text-muted">
                  <Gift className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mt-10 font-display text-xl text-primary-dark">
              Ways to Give
            </h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-3">
              {methods.map(({ icon: Icon, title, description }) => (
                <div key={title} className="rounded-2xl border border-grey-light bg-white p-6">
                  <Icon className="h-6 w-6 text-primary" aria-hidden />
                  <h4 className="mt-3 font-display text-base text-primary-dark">{title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-grey-light bg-background-soft p-6">
              <ShieldCheck className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-3 font-display text-lg text-primary-dark">
                Giving Security
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                All gifts to {churchInfo.name} are handled with transparency
                and accountability by our finance office. [Placeholder —
                further security and stewardship details will be added once
                supplied.]
              </p>
            </div>
            <div className="rounded-2xl border border-grey-light bg-white p-6">
              <Mail className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-3 font-display text-lg text-primary-dark">
                Contact the Finance Office
              </h3>
              <div className="mt-2 space-y-1 text-sm text-text-muted">
                <a href={churchInfo.contact.emailLink} className="block hover:text-primary">
                  {churchInfo.contact.email}
                </a>
                <a href={churchInfo.contact.phoneLink} className="block hover:text-primary">
                  {churchInfo.contact.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Reveal>
    </>
  );
}
