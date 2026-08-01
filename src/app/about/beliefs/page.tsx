import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "What We Believe",
  description: "The core beliefs and doctrinal foundations of Kingdom Grace Chapel.",
};

const beliefs = [
  { title: "[Placeholder — e.g. The Scriptures]", description: "[Placeholder doctrinal statement — replace with verified content.]" },
  { title: "[Placeholder — e.g. The Trinity]", description: "[Placeholder doctrinal statement — replace with verified content.]" },
  { title: "[Placeholder — e.g. Salvation]", description: "[Placeholder doctrinal statement — replace with verified content.]" },
  { title: "[Placeholder — e.g. The Church]", description: "[Placeholder doctrinal statement — replace with verified content.]" },
  { title: "[Placeholder — e.g. Baptism]", description: "[Placeholder doctrinal statement — replace with verified content.]" },
  { title: "[Placeholder — e.g. The Return of Christ]", description: "[Placeholder doctrinal statement — replace with verified content.]" },
];

export default function BeliefsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Foundations"
        title="What We Believe"
        description="[Placeholder — the statements below are structural placeholders and must be replaced with verified doctrinal content before publishing.]"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "What We Believe" },
        ]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-app max-w-3xl">
          <SectionHeading eyebrow="Doctrine" title="Our Statement of Faith" />
          <div className="mt-10 space-y-6">
            {beliefs.map((belief, i) => (
              <div
                key={i}
                className="flex gap-4 rounded-2xl border border-grey-light bg-white p-6"
              >
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <h3 className="font-display text-lg text-primary-dark">
                    {belief.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-muted">
                    {belief.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
