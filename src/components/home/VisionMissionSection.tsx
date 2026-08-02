import { Users, Heart, Bird, Cross } from "lucide-react";
import { churchInfo } from "@/data/site";

const missionIcons = [Users, Heart, Bird, Cross];

export default function VisionMissionSection() {
  return (
    <section className="bg-primary-dark py-20 text-white sm:py-28">
      <div className="container-app grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-light">
            Our Vision
          </p>
          <p className="mt-4 max-w-md text-xl leading-relaxed text-white/90 sm:text-2xl">
            {churchInfo.vision}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-light">
            Our Mission
          </p>

          <div className="relative mt-8 grid grid-cols-4 gap-3">
            <div className="absolute left-5 right-5 top-5 h-px bg-white/15" />
            {churchInfo.mission.map((point, i) => {
              const Icon = missionIcons[i % missionIcons.length];
              return (
                <div
                  key={point.title}
                  className="relative flex flex-col items-center text-center"
                >
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-secondary bg-primary-dark text-sm font-bold text-secondary">
                    {i + 1}
                  </span>
                  <Icon className="mt-3 h-5 w-5 text-secondary-light" aria-hidden />
                  <p className="mt-2 text-xs leading-snug text-white/80">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
