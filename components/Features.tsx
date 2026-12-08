export type FeatureItem = {
  title: string;
  description: string;
};

export type FeaturesProps = {
  title: string;
  subtitle: string;
  items: FeatureItem[];
};

export function Features({ title, subtitle, items }: FeaturesProps) {
  return (
    <section
      data-testid="features"
      className="relative overflow-hidden border-b border-line/70 bg-mist"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,_rgba(31,111,120,0.12),_transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">{subtitle}</p>
        </div>
        <ul className="mt-14 grid gap-0 border-t border-line sm:grid-cols-3">
          {items.map((item, index) => (
            <li
              key={item.title}
              className="animate-feature-settle group border-b border-line px-0 py-8 sm:border-b-0 sm:border-r sm:px-6 sm:py-10 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink transition-colors duration-200 group-hover:text-teal">
                {item.title}
              </h3>
              <span
                aria-hidden
                className="mt-3 block h-px w-10 origin-left scale-x-100 bg-teal transition-transform duration-300 group-hover:scale-x-150"
              />
              <p className="mt-4 text-base leading-relaxed text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
