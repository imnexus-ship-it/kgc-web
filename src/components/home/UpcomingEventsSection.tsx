import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import EventCard from "@/components/cards/EventCard";
import EmptyState from "@/components/ui/EmptyState";
import { events } from "@/data/events";

export default function UpcomingEventsSection() {
  const featured = events.slice(0, 3);

  return (
    <section className="bg-background-soft py-20 sm:py-28">
      <div className="container-app">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Mark Your Calendar" title="Upcoming Events" />
          <Button href="/events" variant="ghost" size="sm">
            View All Events <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>

        {featured.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        ) : (
          <div className="mt-10">
            <EmptyState
              title="No upcoming events yet"
              description="Check back soon for new programmes and gatherings."
            />
          </div>
        )}
      </div>
    </section>
  );
}
