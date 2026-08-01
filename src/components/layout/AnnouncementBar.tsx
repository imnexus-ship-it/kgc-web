"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Link from "next/link";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-primary-dark text-white">
      <div className="container-app flex items-center justify-center gap-3 py-2 text-center text-xs sm:text-sm">
        <p>
          <span className="font-semibold text-secondary-light">
            Save the date:
          </span>{" "}
          Annual Thanksgiving Service —{" "}
          <Link href="/events/annual-thanksgiving-service" className="underline underline-offset-2 hover:text-secondary-light">
            details &amp; registration
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute right-4 flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/10"
        >
          <X className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
