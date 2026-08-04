import Image from "next/image";
import { MapPin, PlayCircle, Clock } from "lucide-react";
import Button from "@/components/ui/Button";
import { churchInfo } from "@/data/site";
import { branches } from "@/data/branches";

export default function HeroSection() {
  const sundayService = churchInfo.serviceTimes.find(
    (s) => s.day.toLowerCase() === "sunday"
  );
  const headquarters = branches.find((b) => b.isHeadquarters);

  return (
    <section className="relative overflow-hidden bg-primary-dark pb-24 pt-16 text-white sm:pb-32 sm:pt-20">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-1.jpg"
          alt="Worship gathering at Kingdom Grace Chapel"
          fill
          sizes="100vw"
          priority
          className="motion-safe:animate-[scale-in_2s_var(--ease-out-quart)_both] object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-primary-dark via-primary-dark/85 to-primary-dark/30" />
      </div>

      <div className="container-app relative z-10">
        <div className="max-w-xl">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.3em] text-secondary-light">
            Welcome to {churchInfo.name}
          </p>
          <h1 className="animate-fade-up mt-4 font-display text-3xl uppercase leading-tight [animation-delay:150ms] sm:text-4xl lg:text-5xl">
            {churchInfo.tagline}
          </h1>
          <p className="animate-fade-up mt-5 max-w-md text-sm leading-relaxed text-white/80 [animation-delay:300ms] sm:text-base">
            A Christ-centred family where lives are transformed, faith is
            strengthened and people are equipped to fulfil their God-given
            purpose.
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap gap-4 [animation-delay:450ms]">
            <Button href="/new-here" icon={<MapPin className="h-4 w-4" aria-hidden />}>
              Plan Your Visit
            </Button>
            <Button
              href="/watch-live"
              variant="outline"
              icon={<PlayCircle className="h-4 w-4" aria-hidden />}
            >
              Watch Online
            </Button>
          </div>

          <div className="animate-fade-up mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6 text-sm text-white/80 [animation-delay:600ms]">
            {sundayService && (
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                <span>
                  <span className="block font-semibold text-white">
                    Sundays
                  </span>
                  {sundayService.displayTime ?? sundayService.time}
                </span>
              </span>
            )}
            {headquarters &&
              (headquarters.googleMaps ? (
                <a
                  href={headquarters.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${headquarters.displayName} location in Google Maps (opens in a new tab)`}
                  className="group flex items-center gap-2 rounded-lg transition-colors hover:text-secondary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-secondary transition-transform group-hover:scale-110"
                    aria-hidden
                  />
                  <span>
                    <span className="block font-semibold text-white underline decoration-secondary/50 decoration-1 underline-offset-4 transition-colors group-hover:decoration-secondary">
                      {headquarters.displayName}
                    </span>
                    {headquarters.address}
                  </span>
                </a>
              ) : (
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
                  <span>
                    <span className="block font-semibold text-white">
                      {headquarters.displayName}
                    </span>
                    {headquarters.address}
                  </span>
                </span>
              ))}
          </div>
        </div>
      </div>

      <div className="container-app relative z-10 mt-10 flex justify-end sm:absolute sm:inset-x-0 sm:bottom-10 sm:mt-0">
        <div className="animate-scale-in rounded-2xl border border-secondary/60 bg-primary-dark/80 px-6 py-4 text-center shadow-xl backdrop-blur-sm [animation-delay:750ms]">
          <p className="font-display text-3xl text-secondary">
            {churchInfo.yearsSinceFounding}+
          </p>
          <p className="mt-1 max-w-[8rem] text-[10px] uppercase leading-snug tracking-[0.15em] text-white/80">
            Years of God&apos;s Faithfulness
          </p>
        </div>
      </div>
    </section>
  );
}
