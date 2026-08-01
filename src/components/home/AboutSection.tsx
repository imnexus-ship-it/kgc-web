import Link from "next/link";
import { BookOpen, Compass, HeartHandshake, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { churchInfo } from "@/data/site";

const links = [
  {
    href: "/about/history",
    label: "Our Story",
    icon: BookOpen,
    description: "How Kingdom Grace Chapel began and where we're headed.",
  },
  {
    href: "/about/vision",
    label: "Our Vision",
    icon: Compass,
    description: "The vision, mission and values that guide us.",
  },
  {
    href: "/about/beliefs",
    label: "What We Believe",
    icon: HeartHandshake,
    description: "The core convictions that shape our faith and practice.",
  },
  {
    href: "/leadership",
    label: "Our Leadership",
    icon: Users,
    description: "Meet the shepherds who serve our church family.",
  },
];

export default function AboutSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-app">
        <SectionHeading
          eyebrow="Who We Are"
          title={`About ${churchInfo.name}`}
          description={`${churchInfo.name} is a Christ-centred family in ${churchInfo.country} with ${churchInfo.branchCountApprox}+ branches, dedicated to transforming lives through the grace and truth of God's Word.`}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {links.map(({ href, label, icon: Icon, description }) => (
            <Link
              key={href}
              href={href}
              className="group rounded-2xl border border-grey-light bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/5 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-lg text-primary-dark">
                {label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
