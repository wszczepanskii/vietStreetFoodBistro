import { useState, useEffect } from "react";
import { restaurant } from "../data/restaurant";

const navLinks = [
  { href: "#o-nas", label: "O nas" },
  { href: "#menu", label: "Menu" },
  { href: "#opinie", label: "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-lacquer/95 backdrop-blur-md shadow-lg shadow-lacquer/20"
          : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"
        aria-label="Główne menu nawigacji"
      >
        <a href="#" className="group flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-jade/20 text-gold transition-colors group-hover:border-gold group-hover:bg-jade/40"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <path d="M12 2C8.5 2 6 4.5 6 8c0 3 2 5.5 4 8.5.8 1.2 1.5 2.3 2 3.5.5-1.2 1.2-2.3 2-3.5 2-3 4-5.5 4-8.5 0-3.5-2.5-6-6-6zm0 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
            </svg>
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-lg font-semibold leading-tight text-broth">
              Viet Street Food
            </p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold/80">
              Bistro
            </p>
          </div>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium tracking-wide text-broth/80 transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={restaurant.phoneHref}
          className="hidden rounded-full bg-chili px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-chili/30 transition-all hover:bg-chili-dark hover:shadow-chili/50 md:inline-flex"
        >
          Zadzwoń
        </a>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-broth md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-0 top-[72px] z-40 bg-lacquer/98 backdrop-blur-lg transition-all duration-300 md:hidden ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-8 pt-12">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="font-display text-2xl text-broth transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={restaurant.phoneHref}
              onClick={closeMenu}
              className="mt-4 inline-flex rounded-full bg-chili px-8 py-3 font-semibold text-white"
            >
              Zadzwoń: {restaurant.phone}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
