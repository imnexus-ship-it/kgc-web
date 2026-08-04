import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import type { ChurchEvent } from "@/types";

export default function EventCard({ event }: { event: ChurchEvent }) {
  const date = new Date(event.startDate);
  const day = date.toLocaleDateString("en-GB", { day: "numeric" });
  const month = date.toLocaleDateString("en-GB", { month: "short" });

  return (
    <article className="hover-lift group overflow-hidden rounded-2xl border border-grey-light bg-white shadow-sm hover:border-secondary/40">
      <Link href={`/events/${event.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-primary">
          <Image
            src={event.image}
            alt={`${event.title} event image`}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex w-14 flex-col items-center rounded-lg bg-white py-1.5 shadow">
            <span className="font-display text-xl leading-none text-primary-dark">
              {day}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-secondary">
              {month}
            </span>
          </div>
        </div>
      </Link>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
          {event.category}
        </p>
        <h3 className="mt-1 font-display text-lg text-primary-dark">
          <Link href={`/events/${event.slug}`} className="hover:underline">
            {event.title}
          </Link>
        </h3>
        <div className="mt-2 space-y-1 text-sm text-text-muted">
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-secondary" aria-hidden /> {event.time}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-secondary" aria-hidden /> {event.venue}
          </p>
        </div>
        <Link
          href={`/events/${event.slug}`}
          className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:text-secondary"
        >
          Register &rarr;
        </Link>
      </div>
    </article>
  );
}
