import Link from "next/link";
import { MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import { branches } from "@/data/branches";

export default function BranchesSection() {
  return (
    <section className="bg-primary-light py-20 text-white sm:py-28">
      <div className="container-app grid gap-12 lg:grid-cols-[1fr_1fr_auto]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-light">
            Our Branches
          </p>
          <h2 className="mt-3 font-display text-2xl uppercase leading-tight sm:text-3xl">
            We Are Closer Than You Think
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
            With branches across communities in Ghana, we are taking the
            Grace to more people, raising leaders and transforming lives.
          </p>
          <Button href="/branches" className="mt-6">
            Find a Branch Near You
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
          {branches.map((branch) => (
            <Link
              key={branch.slug}
              href={`/branches/${branch.slug}`}
              className="flex items-start gap-2.5 text-sm text-white/85 hover:text-white"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
              <span>
                <span className="block font-semibold">{branch.displayName}</span>
                <span className="block text-xs text-white/60">
                  {branch.area}, {branch.city}
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="relative mx-auto flex h-56 w-full max-w-[220px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/5 lg:h-full">
          <div className="relative flex flex-col items-center gap-2 text-center">
            <MapPin className="h-6 w-6 text-secondary" aria-hidden />
            <p className="text-xs text-white/70">
              Branch map
              <br />
              coming soon
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
