import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone, Inbox, ExternalLink } from "lucide-react";
import { churchInfo } from "@/data/site";
import {
  footerQuickLinks,
  footerConnectLinks,
  footerMessagesLinks,
  footerLegalLinks,
} from "@/data/navigation";
import SocialLinks from "./SocialLinks";
import NewsletterForm from "@/components/forms/NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="kente-rule" />
      <div className="container-app grid gap-12 sm:grid-cols-2 lg:grid-cols-5 py-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative h-12 w-12 shrink-0">
              <Image
                src={churchInfo.logo}
                alt="Kingdom Grace Chapel official logo"
                fill
                sizes="48px"
                className="object-contain"
              />
            </span>
            <div>
              <span className="block font-display text-lg">{churchInfo.name}</span>
              <span className="block text-xs uppercase tracking-[0.15em] text-secondary-light">
                {churchInfo.slogan}
              </span>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            A Christ-centred family in {churchInfo.country} with{" "}
            {churchInfo.branchCountApprox}+ branches, welcoming all who seek
            God&apos;s grace and purpose.
          </p>
          <SocialLinks links={churchInfo.social} className="mt-6" />
        </div>

        <div>
          <h3 className="font-display text-base text-secondary-light">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerQuickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-secondary-light">
            Connect
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerConnectLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-3 text-sm text-white/75">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden />
              {churchInfo.headquarters.address}
            </p>
            <p className="flex items-center gap-2">
              <Inbox className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
              {churchInfo.contact.postalAddress}
            </p>
            <a
              href={churchInfo.contact.phoneLink}
              className="flex items-center gap-2 hover:text-white"
            >
              <Phone className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
              {churchInfo.contact.phone}
            </a>
            <a
              href={churchInfo.contact.emailLink}
              className="flex items-center gap-2 hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
              {churchInfo.contact.email}
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base text-secondary-light">
            Messages
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerMessagesLinks.map((link) =>
              link.external ? (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-white"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ) : (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-secondary-light">
            Stay Connected
          </h3>
          <p className="mt-4 text-sm text-white/75">
            Subscribe for sermon releases, event updates and news from
            Kingdom Grace Chapel.
          </p>
          <div className="mt-4">
            <NewsletterForm light />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {churchInfo.name}. All rights
            reserved.
          </p>
          <div className="flex gap-5">
            {footerLegalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
