import Link from "next/link";

export function Nav() {
  return (
    <header className="no-print sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container flex h-16 items-center">
        <Link href="/">
          <img
            src="/brand-assets/guestsquad-logo-horizontal.svg"
            alt="Guest Squad"
            className="h-9 w-auto sm:h-10"
          />
        </Link>
      </div>
    </header>
  );
}
