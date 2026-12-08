export type CtaProps = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
};

export function Cta({ title, subtitle, ctaLabel, ctaHref }: CtaProps) {
  return (
    <section
      id="cta"
      data-testid="cta"
      className="relative overflow-hidden bg-ink text-white"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(135deg,#0f1c24_0%,#15555c_48%,#1f6f78_72%,#c4a35a_140%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(244,247,248,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(244,247,248,0.08)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
            {subtitle}
          </p>
        </div>
        <a
          href={ctaHref}
          className="cta-press inline-flex w-fit items-center bg-gold px-6 py-3.5 text-sm font-semibold tracking-wide text-ink"
        >
          {ctaLabel}
        </a>
      </div>
    </section>
  );
}
