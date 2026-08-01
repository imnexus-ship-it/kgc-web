import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { generalOverseer } from "@/data/leadership";
import SectionHeading from "@/components/ui/SectionHeading";

export default function WelcomeSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-app grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-primary shadow-xl">
          <Image
            src={generalOverseer.photo}
            alt={generalOverseer.imageAlt ?? `Portrait of ${generalOverseer.name}`}
            fill
            sizes="(min-width: 1024px) 448px, 100vw"
            className="object-cover object-top"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow={generalOverseer.position}
            title={generalOverseer.name}
            description={generalOverseer.shortBio}
          />
          <Link
            href="/leadership"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary"
          >
            Meet Our General Overseer <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
