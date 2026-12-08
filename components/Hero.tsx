export type HeroProps = {
  brand: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
};

export function Hero({
  brand,
  headline,
  subheadline,
  ctaLabel,
  ctaHref,
  imageSrc,
  imageAlt,
}: HeroProps) {
  return (
    <section
      data-testid="hero"
      className="relative min-h-[100svh] overflow-hidden bg-ink text-white"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/15"
      />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 sm:px-8 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl">
          <p className="animate-hero-rise font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {brand}
          </p>
          <h1 className="animate-hero-rise-delay-1 mt-5 max-w-xl font-display text-2xl font-medium leading-snug text-white/95 sm:text-3xl">
            {headline}
          </h1>
          <p className="animate-hero-rise-delay-2 mt-4 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
            {subheadline}
          </p>
          <a
            href={ctaHref}
            className="cta-press animate-hero-rise-delay-3 mt-8 inline-flex w-fit items-center bg-gold px-6 py-3.5 text-sm font-semibold tracking-wide text-ink"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
