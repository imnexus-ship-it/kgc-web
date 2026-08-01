"use client";

import { useMemo, useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SearchInput from "@/components/ui/SearchInput";
import FilterSelect from "@/components/ui/FilterSelect";
import BranchCard from "@/components/cards/BranchCard";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";
import { branches, regions, homepagePreviewSlugs } from "@/data/branches";
import { churchInfo } from "@/data/site";

export default function BranchesSection() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");

  const filtered = useMemo(() => {
    if (!query && !region) {
      // Default, curated preview of flagship branches.
      return homepagePreviewSlugs
        .map((slug) => branches.find((b) => b.slug === slug))
        .filter((b): b is NonNullable<typeof b> => Boolean(b));
    }
    return branches.filter((b) => {
      const matchesQuery = b.displayName.toLowerCase().includes(query.toLowerCase());
      const matchesRegion = region ? b.region === region : true;
      return matchesQuery && matchesRegion;
    });
  }, [query, region]);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-app">
        <SectionHeading
          eyebrow={`${churchInfo.branchCountApprox}+ Branches`}
          title="Find a Branch Near You"
          description="Kingdom Grace Chapel is growing across Ghana — with room to add branches in new nations as the Lord leads."
        />

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <SearchInput
            id="branch-search"
            label="Search branches"
            value={query}
            onChange={setQuery}
            placeholder="Search by branch name…"
          />
          <div className="sm:w-56">
            <FilterSelect
              id="branch-region"
              label="All Regions"
              value={region}
              onChange={setRegion}
              options={regions.map((r) => ({ label: r, value: r }))}
            />
          </div>
        </div>

        <div className="mt-6 flex aspect-[21/9] w-full items-center justify-center rounded-2xl border border-dashed border-grey-light bg-background-soft text-sm text-text-muted">
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4" aria-hidden />
            Interactive branch map placeholder — connect Google Maps or Mapbox here.
          </span>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.slice(0, 4).map((branch) => (
              <BranchCard key={branch.slug} branch={branch} />
            ))}
          </div>
        ) : (
          <div className="mt-8">
            <EmptyState
              title="No branches match your search"
              description="Try a different name or clear the region filter."
            />
          </div>
        )}

        <div className="mt-10 text-center">
          <Button href="/branches" size="lg">
            View All Branches <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
