import { HandHeart } from "lucide-react";
import Button from "@/components/ui/Button";

export default function PrayerCTASection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-app">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-grey-light bg-background-soft px-6 py-16 text-center sm:px-16">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HandHeart className="h-6 w-6" aria-hidden />
          </span>
          <h2 className="max-w-xl font-display text-3xl leading-tight text-primary-dark sm:text-4xl">
            We Would Be Honoured to Pray With You
          </h2>
          <p className="max-w-lg text-base text-text-muted">
            No request is too big or too small. Share what&apos;s on your heart
            and our prayer team will stand with you in faith.
          </p>
          <Button href="/prayer-request" size="lg">
            Submit a Prayer Request
          </Button>
          <p className="text-xs text-text-muted">
            You may request confidentiality — your submission will only be
            seen by our prayer team.
          </p>
        </div>
      </div>
    </section>
  );
}
