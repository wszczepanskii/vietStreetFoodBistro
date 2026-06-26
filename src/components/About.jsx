import { restaurant, vibes } from "../data/restaurant";

const icons = {
  lantern: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  bowl: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6" />
    </svg>
  ),
  garden: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6M12 3v18" />
    </svg>
  ),
  speed: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
};

export default function About() {
  return (
    <section id="o-nas" className="texture-rice relative bg-rice py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-jade">
              O nas
            </p>
            <h2 className="font-display text-4xl font-bold leading-tight text-lacquer sm:text-5xl">
              Kawałek Wietnamu{" "}
              <span className="italic text-chili">schowany</span>{" "}
              na Saskiej Kępie
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-lacquer/70">
              Od {restaurant.since} roku karmimy Warszawę aromatycznym pho gotowanym
              na długo warzonym wywarze, chrupiącymi sajgonkami i świeżymi ziołami.
              Nasz lokal znajduje się na tyłach kamienicy przy ulicy Królowej Aldony —
              niepozorny z zewnątrz, magiczny w środku.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-lacquer/70">
              Unikamy zeuropeizowanych dań. Każda miska to hołd dla wietnamskiego
              street foodu — szybko podane, pełne smaku, z szacunkiem do tradycji
              i z serdecznością, która sprawia, że goście wracają latami.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Świeże zioła", "Duże porcje", "Menu weekendowe", "Ogródek"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-jade/20 bg-jade/5 px-4 py-1.5 text-sm font-medium text-jade"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80&auto=format&fit=crop"
                alt="Miska pho ze świeżymi ziołami i limonką"
                className="aspect-[3/4] rounded-2xl object-cover shadow-lg"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80&auto=format&fit=crop"
                alt="Klimatyczne wnętrze restauracji"
                className="mt-8 aspect-[3/4] rounded-2xl object-cover shadow-lg"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-xl bg-lacquer px-6 py-4 shadow-xl sm:-left-8">
              <p className="font-display text-4xl font-bold text-gold">8+</p>
              <p className="text-sm text-broth/70">lat na Saskiej Kępie</p>
            </div>
          </div>
        </div>

        {/* Vibe cards */}
        <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vibes.map((vibe) => (
            <article
              key={vibe.title}
              className="group rounded-2xl border border-steam bg-white p-6 transition-all hover:border-jade/30 hover:shadow-lg hover:shadow-jade/5"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-jade/10 text-jade transition-colors group-hover:bg-jade group-hover:text-white">
                {icons[vibe.icon]}
              </div>
              <h3 className="font-display text-xl font-semibold text-lacquer">
                {vibe.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-lacquer/60">
                {vibe.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
