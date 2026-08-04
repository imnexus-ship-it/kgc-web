import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, MapPin, HeartHandshake } from "lucide-react";
import { generalOverseer } from "@/data/leadership";
import { churchInfo } from "@/data/site";

const stats = [
  {
    icon: Award,
    value: `${generalOverseer.yearsInMinistry}+`,
    label: "Years in Ministry",
  },
  {
    icon: MapPin,
    value: `${churchInfo.branchCountApprox}+`,
    label: "Branches in Ghana",
  },
  {
    icon: HeartHandshake,
    value: "Thousands",
    label: "Lives Impacted",
  },
];

export default function WelcomeMessageSection() {
  return (
    <section className="bg-background-soft py-20 sm:py-28">
      <div className="container-app grid gap-12 lg:grid-cols-[280px_1fr_220px] lg:items-center">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-3xl bg-primary shadow-xl sm:aspect-[3/4] lg:aspect-[2/3]">
          <Image
            src={generalOverseer.photo}
            alt={generalOverseer.imageAlt ?? `Portrait of ${generalOverseer.name}`}
            fill
            sizes="(min-width: 1024px) 280px, 320px"
            className="object-cover object-top"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            Welcome Message
          </p>
          <h2 className="mt-3 font-display text-3xl text-primary-dark sm:text-4xl">
            Grace and Peace to You!
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
            It is my joy to welcome you to {churchInfo.name} — a family
            committed to the Gospel of Grace, changed lives and raising
            transformational ambassadors for Christ.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
            Explore, connect and be part of what God is doing through this
            ministry.
          </p>

          <p className="font-signature mt-6 text-2xl text-primary-dark">
            {generalOverseer.name}
          </p>
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            {generalOverseer.position}
          </p>

          <Link
            href="/leadership#welcome-message"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-accent-light"
          >
            Read Full Message <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>

        <div className="grid gap-5 border-t border-grey-light pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-lg text-accent">{value}</p>
                <p className="text-xs text-text-muted">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
