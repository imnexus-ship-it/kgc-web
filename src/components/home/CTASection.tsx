import type { ReactNode } from "react";

export default function CTASection({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div className="kente-rule h-full w-full" />
      </div>
      <div className="container-app relative flex flex-col items-center gap-6 text-center">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-light">
            {eyebrow}
          </p>
        )}
        <h2 className="max-w-2xl font-display text-3xl leading-tight sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="max-w-xl text-base text-white/80 sm:text-lg">
            {description}
          </p>
        )}
        {children && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
