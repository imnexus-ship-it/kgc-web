import Link from "next/link";
import { ArrowRight, Target, Sparkles, Users, HeartHandshake } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { churchInfo } from "@/data/site";

const icons = [Users, Sparkles, HeartHandshake, Target];

export default function VisionMissionSection() {
  return (
    <section className="bg-primary-dark py-20 text-white sm:py-28">
      <div className="container-app">
        <SectionHeading
          eyebrow="What We're Building Toward"
          title="Our Vision and Mission"
          light
          align="center"
          className="mx-auto"
          description="Kingdom Grace Chapel exists to transform lives, develop people and take the message of God's grace to the world."
        />

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-6 text-center sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-light">
            Our Vision
          </p>
          <p className="mt-3 font-display text-xl leading-relaxed sm:text-2xl">
            &ldquo;{churchInfo.vision}&rdquo;
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {churchInfo.mission.map((point, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div
                key={point.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary-light">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/about/vision"
            className="inline-flex items-center gap-2 font-semibold text-secondary-light hover:text-secondary"
          >
            Read Our Full Vision &amp; Mission <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
