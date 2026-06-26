import { restaurant } from "../data/restaurant";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="kontakt" className="bg-lacquer text-broth">
      {/* CTA band */}
      <div className="border-b border-broth/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-16 text-center lg:flex-row lg:px-8 lg:text-left">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Gotowy na miseczkę pho?
            </h2>
            <p className="mt-2 text-broth/60">
              Otwarte codziennie {restaurant.hours.split(": ")[1]}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={restaurant.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-chili px-8 py-4 font-semibold text-white shadow-lg shadow-chili/30 transition-all hover:bg-chili-dark"
            >
              Nawiguj do nas
            </a>
            <a
              href={restaurant.phoneHref}
              className="inline-flex items-center justify-center rounded-full border border-broth/30 px-8 py-4 font-semibold text-broth transition-all hover:border-gold hover:text-gold"
            >
              {restaurant.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-display text-2xl font-bold">Viet Street Food</p>
            <p className="text-xs uppercase tracking-[0.25em] text-gold/80">Bistro</p>
            <p className="mt-4 text-sm leading-relaxed text-broth/50">
              Autentyczna kuchnia wietnamska inspirowana street foodem.
              Od {restaurant.since} roku na Saskiej Kępie.
            </p>
          </div>

          {/* Address */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Lokalizacja
            </h3>
            <address className="not-italic text-sm leading-relaxed text-broth/70">
              <p>{restaurant.address.street}</p>
              <p>{restaurant.address.district}</p>
              <p>{restaurant.address.city}</p>
            </address>
            <a
              href={restaurant.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-jade-light transition-colors hover:text-gold"
            >
              Otwórz w Mapach
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          {/* Hours */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Godziny otwarcia
            </h3>
            <p className="text-sm text-broth/70">{restaurant.hours}</p>
            <p className="mt-4 text-sm text-broth/50">
              {restaurant.reservationNote}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Kontakt
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={restaurant.phoneHref}
                  className="text-broth/70 transition-colors hover:text-gold"
                >
                  {restaurant.phone}
                </a>
              </li>
              <li>
                <a
                  href={restaurant.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-broth/70 transition-colors hover:text-gold"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  @vietstreetfoodpl
                </a>
              </li>
              <li>
                <a
                  href={restaurant.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-broth/70 transition-colors hover:text-gold"
                >
                  vietstreetfood.pl
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-broth/10 pt-8 sm:flex-row">
          <p className="text-xs text-broth/40">
            &copy; {currentYear} Viet Street Food Bistro. Wszelkie prawa zastrzeżone.
          </p>
          <p className="text-xs text-broth/30">
            Szybko · Tanio · Przyjemnie · Smacznie
          </p>
        </div>
      </div>
    </footer>
  );
}
