"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { TRAVEL_SERVICES } from "@/lib/travel-data";
import { TravelDiscoveryCta } from "@/components/site/travel-discovery-cta";
import { type TravelServiceKey } from "@/components/site/travel-discovery-modal";
import { cn } from "@/lib/utils";


export function TravelNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (servicesRef.current && !servicesRef.current.contains(target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/travel"
      ? pathname === "/travel"
      : pathname.startsWith(href);

  const toggle = (key: string) =>
    setActiveDropdown((v) => (v === key ? null : key));

  const NAV_CTAS: Record<string, { service: TravelServiceKey; label: string }> = {
    "/travel": { service: "general", label: "Book a Discovery Call" },
    "/travel/services/airline-operations": { service: "airline-operations", label: "Book a Consultation" },
    "/travel/services/marine-cruise": { service: "marine-cruise", label: "Book a Discovery Call" },
    "/travel/services/tours-activities": { service: "tours-activities", label: "Book a Discovery Call" },
    "/travel/services/ground-transportation": { service: "ground-transportation", label: "Book a Discovery Call" },
    "/travel/services/travel-agencies": { service: "travel-agencies", label: "Book a Discovery Call" },
    "/travel/services/rail-operations": { service: "rail-operations", label: "Discuss Your Requirements" },
  };
  const navCta = NAV_CTAS[pathname] ?? { service: "general" as TravelServiceKey, label: "Book a Call" };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between md:h-20">

        {/* Logo */}
        <Link href="/travel" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <Image
            src="/brand-assets/guestsquad-logo-horizontal.svg"
            alt="Guest Squad"
            width={160}
            height={40}
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">

          {/* Home */}
          <Link
            href="/travel"
            className={cn(
              "text-sm font-medium transition-colors hover:text-ink",
              isActive("/travel") ? "text-ink" : "text-ink-soft"
            )}
          >
            Home
          </Link>

          {/* Services dropdown */}
          <div className="relative" ref={servicesRef}>
            <button
              onClick={() => toggle("services")}
              aria-expanded={activeDropdown === "services"}
              className={cn(
                "flex items-center gap-1 text-sm font-medium transition-colors hover:text-ink",
                isActive("/travel/services") ? "text-ink" : "text-ink-soft"
              )}
            >
              Services
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", activeDropdown === "services" && "rotate-180")} />
            </button>

            {activeDropdown === "services" && (
              <div className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-xl border border-line bg-paper shadow-lg">
                <div className="p-2">
                  <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                    Industries we serve
                  </p>
                  {TRAVEL_SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/travel/services/${s.slug}`}
                      onClick={() => setActiveDropdown(null)}
                      className="block rounded-lg px-3 py-2.5 hover:bg-surface"
                    >
                      <p className="text-sm font-medium text-ink">{s.shortTitle}</p>
                      <p className="mt-0.5 text-xs text-ink-muted line-clamp-1">{s.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* About */}
          <Link
            href="/travel/about"
            className={cn(
              "text-sm font-medium transition-colors hover:text-ink",
              isActive("/travel/about") ? "text-ink" : "text-ink-soft"
            )}
          >
            About
          </Link>

          {/* Contact */}
          <Link
            href="/travel/contact"
            className={cn(
              "text-sm font-medium transition-colors hover:text-ink",
              isActive("/travel/contact") ? "text-ink" : "text-ink-soft"
            )}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <TravelDiscoveryCta
            service={navCta.service}
            label={navCta.label}
            className="inline-flex h-9 items-center justify-center rounded-md bg-gold-dark px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            ctaLocation="nav-desktop"
          />
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label="Toggle menu"
          className="text-ink md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-line bg-paper md:hidden">
          <nav className="container flex flex-col gap-1 py-4">
            <Link href="/travel" onClick={() => setMenuOpen(false)} className="rounded px-2 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink">
              Home
            </Link>

            <div>
              <p className="px-2 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">Services</p>
              {TRAVEL_SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  href={`/travel/services/${s.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded px-3 py-2 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink"
                >
                  {s.shortTitle}
                </Link>
              ))}
            </div>

            <Link href="/travel/about" onClick={() => setMenuOpen(false)} className="rounded px-2 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink">About</Link>
            <Link href="/travel/contact" onClick={() => setMenuOpen(false)} className="rounded px-2 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink">Contact</Link>

            <div className="mt-2 px-2">
              <TravelDiscoveryCta
                service={navCta.service}
                label={navCta.label}
                className="inline-flex h-10 w-full items-center justify-center rounded-md bg-gold-dark text-sm font-medium text-paper"
                ctaLocation="nav-mobile"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
