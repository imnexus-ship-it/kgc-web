import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import MinistryCard from "@/components/cards/MinistryCard";
import EmptyState from "@/components/ui/EmptyState";
import { ministries } from "@/data/ministries";

export const metadata: Metadata = {
  title: "Ministries",
  description: "Discover ministries at Kingdom Grace Chapel and find where you belong.",
};

export default function MinistriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Our Ministries"
        description="Find a place to belong, grow in faith, and serve alongside others."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Ministries" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-app">
          {ministries.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ministries.map((ministry) => (
                <MinistryCard key={ministry.slug} ministry={ministry} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Ministries coming soon"
              description="Our ministry list is being finalised — check back soon."
            />
          )}
        </div>
      </section>
    </>
  );
}
