import { useState } from "react";
import { testimonials } from "../data/restaurant";

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`Ocena ${rating} na 5`}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < rating ? "text-gold" : "text-steam"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="opinie" className="texture-rice bg-broth py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-jade">
            Opinie gości
          </p>
          <h2 className="font-display text-4xl font-bold text-lacquer sm:text-5xl">
            Co mówią o nas
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-lacquer/60">
            Setki entuzjastycznych recenzji na Google — oto głos naszych gości.
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="relative mx-auto mt-16 max-w-3xl">
          <blockquote className="rounded-3xl border border-steam bg-white p-8 shadow-xl shadow-lacquer/5 sm:p-12">
            <div className="mb-2 flex items-center justify-between">
              <StarRating rating={testimonials[active].rating} />
              <span className="rounded-full bg-jade/10 px-3 py-1 text-xs font-semibold text-jade">
                {testimonials[active].highlight}
              </span>
            </div>
            <p className="font-display text-2xl font-medium leading-relaxed text-lacquer sm:text-3xl">
              &ldquo;{testimonials[active].text}&rdquo;
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-jade text-lg font-bold text-white">
                {testimonials[active].author.charAt(0)}
              </div>
              <div>
                <cite className="not-italic font-semibold text-lacquer">
                  {testimonials[active].author}
                </cite>
                <p className="text-sm text-lacquer/50">{testimonials[active].role}</p>
              </div>
            </footer>
          </blockquote>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-lacquer/10 bg-white text-lacquer transition-all hover:border-jade hover:text-jade"
              aria-label="Poprzednia opinia"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Wybierz opinię">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === active ? "w-8 bg-jade" : "w-2 bg-lacquer/20 hover:bg-lacquer/40"
                  }`}
                  aria-label={`Opinia ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-lacquer/10 bg-white text-lacquer transition-all hover:border-jade hover:text-jade"
              aria-label="Następna opinia"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Grid of mini testimonials */}
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((t) => (
            <article
              key={t.id}
              className="rounded-2xl border border-steam bg-white/60 p-6 backdrop-blur-sm"
            >
              <StarRating rating={t.rating} />
              <p className="mt-3 text-sm leading-relaxed text-lacquer/70 line-clamp-3">
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="mt-4 text-sm font-semibold text-lacquer">— {t.author}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
