import { SITE } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="no-print border-t border-line bg-surface">
      <div className="container flex flex-col gap-2 py-10 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} {SITE.brand}. A {SITE.parentName} company.</p>
        <a href={SITE.mainUrl} className="hover:text-ink">guestsquad.com</a>
      </div>
    </footer>
  );
}
