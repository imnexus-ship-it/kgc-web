import Breadcrumb from "@/components/ui/Breadcrumb";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb: { label: string; href?: string }[];
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-20 text-white shadow-lg sm:py-24">
      {/* Ambient gradient wash — adds depth behind the text without
          needing an image on every page. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-secondary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="container-app relative">
        <div className="animate-fade-in [&_a]:text-white/60 [&_a:hover]:text-white [&_span]:text-white">
          <Breadcrumb items={breadcrumb} />
        </div>
        {eyebrow && (
          <p className="animate-fade-up mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-secondary-light [animation-delay:120ms]">
            {eyebrow}
          </p>
        )}
        <h1 className="animate-fade-up mt-3 max-w-2xl font-display text-4xl leading-tight [animation-delay:260ms] sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="animate-fade-up mt-4 max-w-xl text-base text-white/80 [animation-delay:400ms] sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
