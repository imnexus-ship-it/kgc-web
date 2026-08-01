import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { churchInfo } from "@/data/site";

export const metadata: Metadata = {
  title: "Our History",
  description: `The story of ${churchInfo.name}.`,
};

const milestones = [
  { year: "[Year]", title: "[Placeholder Milestone]", description: "[Placeholder description of a key moment in the church's history.]" },
  { year: "[Year]", title: "[Placeholder Milestone]", description: "[Placeholder description of a key moment in the church's history.]" },
  { year: "[Year]", title: "[Placeholder Milestone]", description: "[Placeholder description of a key moment in the church's history.]" },
  { year: "Today", title: "Growing Across Ghana", description: `${churchInfo.name} continues to grow, with ${churchInfo.branchCountApprox}+ branches across the nation.` },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Our History"
        description="[Placeholder — this timeline will be replaced with verified milestones once supplied by church leadership.]"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Our History" },
        ]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-app max-w-3xl">
          <SectionHeading eyebrow="Timeline" title="Milestones in Our Journey" />

          <ol className="mt-12 space-y-10 border-l border-grey-light pl-8">
            {milestones.map((m, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[2.35rem] flex h-4 w-4 items-center justify-center rounded-full bg-secondary ring-4 ring-white" />
                <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
                  {m.year}
                </p>
                <h3 className="mt-1 font-display text-xl text-primary-dark">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {m.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
