import { HandHeart, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function PrayerCTASection() {
  return (
    <section className="bg-accent text-white">
      <div className="container-app flex flex-col items-center justify-between gap-6 py-10 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40">
            <HandHeart className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-lg uppercase leading-tight sm:text-xl">
              We Would Be Honoured to Pray With You
            </h2>
            <p className="mt-1 text-sm text-white/85">
              Send us your prayer request and our team will stand with you in
              faith.
            </p>
          </div>
        </div>
        <Button
          href="/prayer-request"
          variant="outline"
          icon={<ArrowRight className="h-4 w-4" aria-hidden />}
        >
          Send Prayer Request
        </Button>
      </div>
    </section>
  );
}
