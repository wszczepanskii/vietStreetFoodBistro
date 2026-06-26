import { menuHighlights } from "../data/restaurant";

const badgeColors = {
  Bestseller: "bg-chili/10 text-chili border-chili/20",
  "Chef's Pick": "bg-gold/10 text-gold border-gold/30",
  "Ulubione gości": "bg-jade/10 text-jade border-jade/20",
  Starter: "bg-lacquer/5 text-lacquer border-lacquer/10",
  Pikantne: "bg-chili/10 text-chili-dark border-chili/20",
  Deser: "bg-gold/10 text-gold border-gold/30",
};

export default function Menu() {
  return (
    <section id="menu" className="diagonal-slice relative bg-lacquer py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Menu
          </p>
          <h2 className="font-display text-4xl font-bold text-broth sm:text-5xl">
            Ulubione dania gości
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-broth/60">
            Krótka, starannie dobrana karta — wszystko świeże, szybko podane
            i pełne autentycznych smaków. Na stole zawsze czeka pasta chili,
            limonka i świeże zioła.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {menuHighlights.map((dish) => (
            <article
              key={dish.id}
              className="group overflow-hidden rounded-2xl border border-broth/10 bg-lacquer-light transition-all hover:border-gold/30 hover:shadow-2xl hover:shadow-black/30"
            >
              <div className="relative overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lacquer via-transparent to-transparent opacity-60" />
                <span
                  className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${badgeColors[dish.badge] || badgeColors.Starter}`}
                >
                  {dish.badge}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gold/70">
                      {dish.nameVi}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-broth">
                      {dish.name}
                    </h3>
                  </div>
                  <p className="shrink-0 font-semibold text-gold">{dish.price}</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-broth/55">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-broth/50">
            Pełne menu, menu weekendowe i extra pozycje dostępne w lokalu.
          </p>
          <a
            href="https://vietstreetfood.pl/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 px-8 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-lacquer"
          >
            Zobacz pełne menu online
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
