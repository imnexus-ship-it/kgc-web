import { Clock, Calendar } from "lucide-react";
import type { ServiceTime } from "@/types";

export default function ServiceCard({ service }: { service: ServiceTime }) {
  return (
    <div className="group rounded-2xl border border-grey-light bg-white p-6 transition-shadow hover:shadow-lg">
      <div className="mb-5 h-1 w-10 rounded-full bg-secondary/60" />
      <h3 className="font-display text-xl text-primary-dark">
        {service.name}
      </h3>
      <div className="mt-3 space-y-1.5 text-sm text-text-muted">
        <p className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-secondary" aria-hidden />
          {service.day}
        </p>
        <p className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-secondary" aria-hidden />
          {service.time}
        </p>
      </div>
      {service.description && (
        <p className="mt-4 text-sm leading-relaxed text-text-muted">
          {service.description}
        </p>
      )}
    </div>
  );
}
