import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import MinistryCard from "@/components/cards/MinistryCard";
import { ministries } from "@/data/ministries";

export default function MinistriesSection() {
  return (
    <section className="bg-background-soft py-20 sm:py-28">
      <div className="container-app">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Get Involved"
            title="Ministries"
            description="Find a place to belong, grow and serve."
          />
          <Button href="/ministries" variant="ghost" size="sm">
            View All Ministries <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.slice(0, 6).map((ministry) => (
            <MinistryCard key={ministry.slug} ministry={ministry} />
          ))}
        </div>
      </div>
    </section>
  );
}
