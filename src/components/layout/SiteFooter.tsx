import React from "react";
import Link from "next/link";
import { INSTITUTION_CONTACT } from "@/lib/content/institution";
import { SasmiraWordmark } from "@/components/visual/SasmiraWordmark";

const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Management", href: "/management" },
  { label: "Research", href: "/research" },
  { label: "Testing", href: "/testing" },
  { label: "Education", href: "/education" },
  { label: "Publications", href: "/publications" },
  { label: "Events", href: "/events" },
  { label: "Careers", href: "/careers" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="paper-surface paper-charcoal text-[var(--text-light-muted)] border-t border-[rgba(240,235,221,0.14)]">
      <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] py-12 lg:py-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-[rgba(240,235,221,0.14)]">
          <div className="space-y-2">
            <SasmiraWordmark tone="light" />
            <p className="text-[12.5px] tracking-[0.08em] uppercase text-[var(--color-ivory)]">
              {INSTITUTION_CONTACT.fullName} &middot; Est.{" "}
              {INSTITUTION_CONTACT.established}
            </p>
            <p className="text-[11.5px] text-[var(--text-light-muted)]/85">
              {INSTITUTION_CONTACT.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[var(--color-ivory)]"
          >
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[var(--color-brass-light)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px]">
          <p>{INSTITUTION_CONTACT.address}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${INSTITUTION_CONTACT.email}`}
              className="hover:text-[var(--color-ivory)] transition-colors"
            >
              {INSTITUTION_CONTACT.email}
            </a>
            <a
              href="tel:+912269776000"
              className="hover:text-[var(--color-ivory)] transition-colors"
            >
              {INSTITUTION_CONTACT.phone}
            </a>
            <span className="text-[var(--text-light-muted)]/75">
              &copy; {new Date().getFullYear()} SASMIRA. All Rights Reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
