export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
};

export type PricingProps = {
  title: string;
  subtitle: string;
  plans: PricingPlan[];
};

export function Pricing({ title, subtitle, plans }: PricingProps) {
  return (
    <section
      data-testid="pricing"
      className="border-b border-line/70 bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">{subtitle}</p>
        </div>
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {plans.map((plan) => {
            const highlighted = Boolean(plan.highlighted);
            return (
              <li
                key={plan.name}
                className={
                  highlighted
                    ? "flex flex-col border border-teal bg-mist px-7 py-8 sm:px-8"
                    : "flex flex-col border border-line bg-white/50 px-7 py-8 sm:px-8"
                }
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                    {plan.name}
                  </h3>
                  {highlighted ? (
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                      Recommended
                    </span>
                  ) : null}
                </div>
                <p
                  className={
                    highlighted
                      ? "mt-4 font-display text-3xl font-semibold text-teal"
                      : "mt-4 font-display text-3xl font-semibold text-ink"
                  }
                >
                  {plan.price}
                </p>
                <p className="mt-2 text-base text-muted">{plan.description}</p>
                <ul className="mt-6 flex-1 space-y-2.5 text-sm leading-relaxed text-ink/85">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span
                        aria-hidden
                        className={
                          highlighted
                            ? "mt-2 h-1.5 w-1.5 shrink-0 bg-gold"
                            : "mt-2 h-1.5 w-1.5 shrink-0 bg-teal"
                        }
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={plan.ctaHref}
                  className={
                    highlighted
                      ? "cta-press mt-8 inline-flex w-fit items-center bg-ink px-5 py-3 text-sm font-semibold text-white"
                      : "cta-press mt-8 inline-flex w-fit items-center border border-ink px-5 py-3 text-sm font-semibold text-ink hover:bg-ink hover:text-white"
                  }
                >
                  {plan.ctaLabel}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
