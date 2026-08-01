import Image from "next/image";
import Link from "next/link";
import { PlayCircle, Headphones, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import SermonArchiveLinks from "@/components/cards/SermonArchiveLinks";
import { sermons } from "@/data/sermons";
import { formatDate } from "@/lib/utils";

export default function LatestSermonSection() {
  const latest = sermons.find((s) => s.featured) ?? sermons[0];

  // No verified individual sermons yet — point visitors to the official
  // YouTube and Facebook archives instead of showing invented content.
  if (!latest) {
    return (
      <section className="py-20 sm:py-28">
        <div className="container-app">
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-grey-light bg-background-soft px-6 py-16 text-center sm:px-16">
            <SectionHeading
              eyebrow="Grow in the Word"
              title="Watch Our Messages"
              align="center"
              className="mx-auto"
              description="Catch up on sermons, worship services and previous broadcasts from Kingdom Grace Chapel."
            />
            <SermonArchiveLinks />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-28">
      <div className="container-app">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Latest Message" title="Recent Sermon" />
          <Button href="/sermons" variant="ghost" size="sm">
            Explore Our Full Sermon Archive <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>

        <div className="mt-10 grid gap-10 overflow-hidden rounded-3xl border border-grey-light bg-white lg:grid-cols-2">
          <div className="relative aspect-video overflow-hidden bg-primary lg:aspect-auto">
            <Image
              src={latest.thumbnail}
              alt={`${latest.title} sermon thumbnail`}
              fill
              className="object-cover"
            />
            <Link
              href={`/sermons/${latest.slug}`}
              aria-label={`Play ${latest.title}`}
              className="absolute inset-0 flex items-center justify-center bg-primary-dark/20 transition-colors hover:bg-primary-dark/30"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary">
                <PlayCircle className="h-8 w-8" aria-hidden />
              </span>
            </Link>
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
              {latest.series ?? "Message"}
            </p>
            <h3 className="mt-2 font-display text-2xl text-primary-dark sm:text-3xl">
              {latest.title}
            </h3>
            <p className="mt-2 text-sm text-text-muted">
              {latest.speaker} · {formatDate(latest.date)}
            </p>
            <p className="mt-1 font-medium text-primary">{latest.scripture}</p>
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              {latest.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button
                href={`/sermons/${latest.slug}`}
                icon={<PlayCircle className="h-4 w-4" aria-hidden />}
              >
                Watch Now
              </Button>
              <Button
                href={`/sermons/${latest.slug}`}
                variant="secondary"
                icon={<Headphones className="h-4 w-4" aria-hidden />}
              >
                Listen
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
