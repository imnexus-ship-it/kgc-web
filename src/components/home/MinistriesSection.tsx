import Link from "next/link";
import { Baby, Users2, HeartHandshake, Shield, Music, Globe2, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { ministryCategoryNames } from "@/data/ministries";

const ministryIcons: Record<string, typeof Baby> = {
  "Children's Ministry": Baby,
  "Youth Ministry": Users2,
  "Women's Ministry": HeartHandshake,
  "Men's Ministry": Shield,
  "Music Ministry": Music,
  "Missions & Evangelism": Globe2,
};

export default function MinistriesSection() {
  return (
    <section className="bg-background-soft py-20 sm:py-28">
      <div className="container-app">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-secondary/60" aria-hidden />
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
            Our Ministries
          </p>
          <span className="h-px w-10 bg-secondary/60" aria-hidden />
        </div>

        <div className="mt-10 grid grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-6">
          {ministryCategoryNames.map((name) => {
            const Icon = ministryIcons[name] ?? Users2;
            return (
              <Link
                key={name}
                href="/ministries"
                className="group flex flex-col items-center gap-3 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white transition-colors group-hover:bg-accent-light">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <span className="text-xs font-semibold leading-snug text-primary-dark sm:text-sm">
                  {name}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button href="/ministries" variant="accent" size="sm">
            Explore Ministries <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
