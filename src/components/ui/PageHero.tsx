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
    <section className="relative overflow-hidden bg-primary-dark py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <div className="kente-rule h-full w-full" />
      </div>
      <div className="container-app relative">
        <div className="[&_a]:text-white/60 [&_a:hover]:text-white [&_span]:text-white">
          <Breadcrumb items={breadcrumb} />
        </div>
        {eyebrow && (
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-secondary-light">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
