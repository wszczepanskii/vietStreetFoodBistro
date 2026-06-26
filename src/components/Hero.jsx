import { restaurant } from "../data/restaurant";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden bg-lacquer"
      aria-label="Strona główna"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80&auto=format&fit=crop"
          alt=""
          className="h-full w-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-lacquer via-lacquer/90 to-lacquer/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-lacquer via-transparent to-lacquer/40" />
      </div>

      {/* Decorative elements */}
      <div className="pointer-events-none absolute right-8 top-1/4 hidden lg:block" aria-hidden="true">
        <div className="lantern-glow h-32 w-32 rounded-full bg-gold/10 blur-3xl" />
      </div>
      <div className="pointer-events-none absolute bottom-32 left-1/4 flex gap-3" aria-hidden="true">
        <div className="steam-wisp h-16 w-1 rounded-full bg-broth/20" />
        <div className="steam-wisp h-20 w-1 rounded-full bg-broth/15" />
        <div className="steam-wisp h-12 w-1 rounded-full bg-broth/25" />
      </div>

      {/* Bamboo line decoration */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-jade to-transparent opacity-60"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 py-32 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-0">
        <div className="max-w-xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Od {restaurant.since} roku · Saska Kępa
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.1] text-broth sm:text-6xl lg:text-7xl">
            Smaki ulicy{" "}
            <span className="italic text-gold">Wietnamu</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-broth/70 sm:text-xl">
            {restaurant.tagline}. Aromatyczne pho, chrupiące sajgonki i świeże
            zioła — przygotowane na miejscu, bez kompromisów.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={restaurant.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-chili px-8 py-4 text-base font-semibold text-white shadow-xl shadow-chili/30 transition-all hover:bg-chili-dark hover:shadow-chili/50"
            >
              Odwiedź nas
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-broth/30 px-8 py-4 text-base font-medium text-broth transition-all hover:border-gold hover:text-gold"
            >
              Zobacz menu
            </a>
          </div>

          <p className="mt-6 text-sm text-broth/50">
            {restaurant.reservationNote}
          </p>
        </div>

        {/* Hero visual card */}
        <div className="relative hidden lg:block">
          <div className="relative overflow-hidden rounded-2xl border border-gold/20 shadow-2xl shadow-black/40">
            <img
              src="https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=800&q=80&auto=format&fit=crop"
              alt="Miska aromatycznej zupy pho ze świeżymi ziołami"
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lacquer/80 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-display text-2xl font-semibold text-broth">Pho Bò Hà Nội</p>
                  <p className="text-sm text-broth/60">Najczęściej polecane danie</p>
                </div>
                <div className="flex gap-0.5" aria-label="Ocena 5 na 5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating accent card */}
          <div className="absolute -left-8 -top-6 rounded-xl border border-jade/30 bg-jade/90 px-5 py-4 shadow-xl backdrop-blur-sm">
            <p className="font-display text-3xl font-bold text-broth">4.8</p>
            <p className="text-xs text-broth/70">Google Reviews</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#o-nas"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-broth/40 transition-colors hover:text-gold"
        aria-label="Przewiń w dół"
      >
        <svg className="h-6 w-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  );
}
