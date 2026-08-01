import { Gift, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

const supported = [
  "Ministry and outreach programmes",
  "Church development and facilities",
  "Missions and evangelism",
  "Support for those in need",
];

export default function GivingSection() {
  return (
    <section className="bg-primary-dark py-20 text-white sm:py-28">
      <div className="container-app grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Give"
            title="Partner With Us Through Giving"
            light
            description="“Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.” — 2 Corinthians 9:7"
          />
          <ul className="mt-6 space-y-3 text-sm text-white/85">
            {supported.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Gift className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/give" size="lg">
              Give Now
            </Button>
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs text-white/60">
            <ShieldCheck className="h-4 w-4 text-secondary" aria-hidden />
            Giving details, including mobile money and bank information, will
            be published once verified by our finance office.
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-sm leading-relaxed text-white/75">
            Your giving fuels the mission of Kingdom Grace Chapel — from
            weekly worship gatherings to outreach across our{" "}
            {`branches in Ghana`}. Every contribution is stewarded with
            transparency and gratitude.
          </p>
          <p className="mt-4 text-sm text-white/60">
            [Placeholder — mobile money, bank transfer and international
            giving details will appear here once supplied.]
          </p>
        </div>
      </div>
    </section>
  );
}
