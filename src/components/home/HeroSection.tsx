import Image from "next/image";
import { ArrowRight, PlayCircle, Radio, Clock, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import { churchInfo } from "@/data/site";

export default function HeroSection() {
  const sundayService = churchInfo.serviceTimes.find(
    (s) => s.day.toLowerCase() === "sunday"
  );

  return (
    <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-primary-dark text-white sm:min-h-[92vh]">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-1.jpg"
          alt="Worship gathering at Kingdom Grace Chapel"
          fill
          priority
          className="object-cover grayscale contrast-[0.92]"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <div className="container-app relative z-10 pb-16 pt-28 sm:pb-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary-light">
            Church Love, Faith Love
          </p>
          <h1 className="mt-6 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Welcome To Our Church
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            At Kingdom Grace Chapel, we celebrate grace, community and the hope of Christ. Join us for worship, live streaming and ministry that helps you grow in faith and purpose.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/new-here" size="lg">
              I&apos;m New Here
            </Button>
            <Button
              href="/watch-live"
              size="lg"
              variant="outline"
              icon={<Radio className="h-4 w-4" aria-hidden />}
            >
              Watch Live
            </Button>
          </div>
        </div>

        <div className="mt-12 max-w-5xl rounded-[2rem] bg-white/95 p-6 shadow-2xl shadow-slate-900/10 backdrop-blur-sm sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <div className="relative overflow-hidden rounded-3xl bg-primary text-white">
              <div className="absolute inset-0 opacity-90 bg-gradient-to-br from-secondary to-primary" />
              <div className="relative flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white">
                  <PlayCircle className="h-8 w-8" aria-hidden />
                </div>
                <p className="text-sm uppercase tracking-[0.3em] text-secondary-light">
                  Live Stream
                </p>
                <p className="text-base leading-snug text-white/90">
                  {sundayService
                    ? `Every ${sundayService.day} at ${sundayService.displayTime ?? sundayService.time}`
                    : "Sunday service time to be confirmed"}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
                  Join the Sunday Live Stream
                </p>
                <h2 className="mt-4 text-3xl font-semibold text-primary-dark sm:text-4xl">
                  Worship, prayer and the Word live from KGC
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Tune in for powerful worship, inspiring teaching and a warm welcome from anywhere in the world.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button href="/watch-live" size="md">
                  Join Now
                </Button>
                <Button href="/sermons" variant="ghost" size="md" icon={<ArrowRight className="h-4 w-4" aria-hidden />}>
                  Past Messages
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/80">
          {sundayService && (
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-secondary" aria-hidden />
              {sundayService.day} · {sundayService.time}
            </span>
          )}
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-secondary" aria-hidden />
            {churchInfo.headquarters.address}
          </span>
        </div>
      </div>
    </section>
  );
}
