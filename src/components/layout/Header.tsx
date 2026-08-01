"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ExternalLink, Radio, Menu } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { churchInfo } from "@/data/site";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 shadow-md backdrop-blur"
          : "bg-white/90 backdrop-blur-sm"
      )}
    >
      <div className="container-app flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative h-10 w-10 shrink-0 sm:h-14 sm:w-14">
            <Image
              src={churchInfo.logo}
              alt="Kingdom Grace Chapel official logo"
              fill
              sizes="56px"
              className="object-contain"
              priority
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm text-primary-dark sm:text-lg">
              {churchInfo.name}
            </span>
            <span className="hidden text-[11px] uppercase tracking-[0.15em] text-secondary md:inline">
              {churchInfo.slogan}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {mainNav.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenDropdown(item.label)}
              onMouseLeave={() => item.children && setOpenDropdown(null)}
            >
              <Link
                href={item.href}
                className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-text-dark hover:bg-primary/5 hover:text-primary"
                aria-expanded={item.children ? openDropdown === item.label : undefined}
                aria-haspopup={item.children ? "true" : undefined}
              >
                {item.label}
                {item.children && (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                )}
              </Link>
              {item.children && openDropdown === item.label && (
                <div className="absolute left-0 top-full w-64 rounded-xl border border-grey-light bg-white p-2 shadow-lg">
                  {item.children.map((child) =>
                    child.external ? (
                      <a
                        key={child.href}
                        href={child.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-lg px-4 py-2.5 text-sm text-text-dark hover:bg-background-soft hover:text-primary"
                      >
                        {child.label}
                        <ExternalLink className="h-3.5 w-3.5 text-text-muted" aria-hidden />
                      </a>
                    ) : (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-4 py-2.5 text-sm text-text-dark hover:bg-background-soft hover:text-primary"
                      >
                        {child.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href="/watch-live"
            size="sm"
            className="hidden lg:inline-flex"
            icon={<Radio className="h-4 w-4" aria-hidden />}
          >
            Watch Live
          </Button>
          <Button
            href="/give"
            size="sm"
            variant="secondary"
            className="hidden lg:inline-flex"
          >
            Donate
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-grey-light text-primary lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
      <div className="kente-rule--soft" />

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
