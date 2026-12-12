"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { INSTITUTION_CONTACT } from "@/lib/content/institution";
import { PRIMARY_NAV, SEARCHABLE_INDEX } from "@/lib/navigation/routes";
import { SasmiraWordmark } from "@/components/visual/SasmiraWordmark";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const filteredItems = SEARCHABLE_INDEX.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || pathname !== "/"
            ? "bg-[#20211D]/95 border-b border-[rgba(240,235,221,0.12)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] h-[76px] lg:h-[84px] flex items-center justify-between gap-4">
          {/* Left: Official SASMIRA Wordmark + Full Institutional Tagline */}
          <Link
            href="/"
            className="flex items-center gap-3.5 shrink-0 group focus-visible:outline-none"
            aria-label="SASMIRA — The Synthetic & Art Silk Mills' Research Association"
          >
            <SasmiraWordmark tone="light" />
            <span
              aria-hidden="true"
              className="hidden 2xl:block h-7 w-px bg-[rgba(240,235,221,0.28)]"
            />
            <span className="hidden 2xl:flex flex-col max-w-[260px] leading-[1.26] text-[var(--text-light-muted)]">
              <span className="text-[9.5px] font-semibold tracking-[0.09em] uppercase text-[var(--color-ivory)]">
                {INSTITUTION_CONTACT.fullName}
              </span>
              <span className="text-[9px] tracking-[0.03em] text-[var(--text-light-muted)]/85">
                {INSTITUTION_CONTACT.tagline}
              </span>
            </span>
          </Link>

          {/* Centre/Right: Desktop Navigation with Dropdowns */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const hasChildren = Boolean(item.children?.length);

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.href)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    onFocus={() => hasChildren && setOpenDropdown(item.href)}
                    className={`relative py-2 inline-flex items-center gap-1 text-[13px] font-medium tracking-[0.02em] transition-colors duration-200 ${
                      isActive
                        ? "text-[var(--color-brass-light)]"
                        : "text-[var(--color-ivory)] hover:text-[var(--color-brass-light)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown className="w-3 h-3 opacity-70" aria-hidden="true" />
                    )}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 bottom-0 w-full h-[1.5px] bg-[var(--color-brass-light)] transition-transform duration-200 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>

                  {hasChildren && openDropdown === item.href && (
                    <div className="absolute left-0 top-full pt-1.5 w-60 z-50">
                      <div className="bg-[#20211D] border border-[rgba(240,235,221,0.16)] py-2 editorial-print-shadow">
                        {item.children!.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2 text-[12.5px] text-[var(--text-light-muted)] hover:text-[var(--color-brass-light)] hover:bg-[rgba(240,235,221,0.05)] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Far Right: Search & Mobile Menu Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search institutional pages"
              className="w-10 h-10 flex items-center justify-center text-[var(--color-ivory)] hover:text-[var(--color-brass-light)] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[var(--color-ivory)] hover:text-[var(--color-brass-light)] transition-colors"
            >
              <Menu className="w-6 h-6" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Quick-Jump Search Overlay */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Institutional directory search"
          className="fixed inset-0 z-[999] bg-[#191A16]/90 flex items-start justify-center pt-24 px-6"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg paper-surface paper-charcoal border border-[var(--line-light)] p-6 text-[var(--color-ivory)] editorial-print-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[var(--line-light)]">
              <span className="editorial-eyebrow text-[var(--color-brass-light)]">
                Institutional Directory
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-[var(--text-light-muted)] hover:text-[var(--color-ivory)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Management, Testing, Research, MMTI, Careers..."
              className="w-full mt-4 bg-transparent border-b border-[var(--line-light)] py-2.5 text-[15px] text-[var(--color-ivory)] placeholder:text-[var(--text-light-muted)]/60 focus:outline-none focus:border-[var(--color-brass-light)]"
            />
            <ul className="mt-4 divide-y divide-[rgba(240,235,221,0.1)] max-h-80 overflow-y-auto">
              {filteredItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between py-3 hover:text-[var(--color-brass-light)] transition-colors"
                  >
                    <span className="font-serif text-xl">{item.label}</span>
                    <span className="text-xs tracking-[0.2em] text-[var(--text-light-muted)]">
                      {item.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Full-Screen Charcoal Editorial Mobile Menu with Accordion Sub-Routes */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[999] h-[100dvh] w-screen bg-[#20211D] paper-surface paper-charcoal text-[var(--color-ivory)] flex flex-col justify-between px-6 py-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <SasmiraWordmark tone="light" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 flex items-center justify-center text-[var(--color-ivory)] hover:text-[var(--color-brass-light)]"
            >
              <X className="w-6 h-6" strokeWidth={1.6} />
            </button>
          </div>

          <nav aria-label="Mobile sections" className="my-6">
            <ul className="divide-y divide-[rgba(240,235,221,0.14)]">
              {PRIMARY_NAV.map((item) => {
                const isExpanded = openMobileGroup === item.href;
                return (
                  <li key={item.href} className="py-3">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-serif text-[28px] leading-tight hover:text-[var(--color-brass-light)] transition-colors"
                      >
                        {item.label}
                      </Link>
                      <div className="flex items-center gap-3">
                        <span className="text-xs tracking-[0.2em] text-[var(--text-light-muted)]">
                          {item.sectionNumber}
                        </span>
                        {item.children && (
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMobileGroup(isExpanded ? null : item.href)
                            }
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={isExpanded}
                            className="p-1.5 text-[var(--text-light-muted)]"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>
                    </div>
                    {item.children && isExpanded && (
                      <ul className="mt-2 pl-4 space-y-2 border-l border-[rgba(240,235,221,0.2)]">
                        {item.children.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1 text-[14px] text-[var(--text-light-muted)] hover:text-[var(--color-brass-light)]"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="pt-4 border-t border-[var(--line-light)] text-xs text-[var(--text-light-muted)] space-y-1">
            <p className="uppercase tracking-[0.14em] text-[var(--color-brass-light)]">
              {INSTITUTION_CONTACT.fullName}
            </p>
            <p className="text-[11px] text-[var(--text-light-muted)]/90">
              {INSTITUTION_CONTACT.tagline}
            </p>
            <p>{INSTITUTION_CONTACT.address}</p>
            <p>
              {INSTITUTION_CONTACT.email} &middot; {INSTITUTION_CONTACT.phone}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
