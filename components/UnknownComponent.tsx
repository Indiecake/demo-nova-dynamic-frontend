export type UnknownComponentProps = {
  type: string;
};

export function UnknownComponent({ type }: UnknownComponentProps) {
  return (
    <section
      data-testid="unknown-component"
      className="border-y border-signal/30 bg-signal-bg"
      role="status"
    >
      <div className="mx-auto flex max-w-6xl items-start gap-4 px-6 py-8 sm:px-8">
        <span
          aria-hidden
          className="mt-1.5 h-2 w-2 shrink-0 bg-signal"
        />
        <div>
          <p className="font-display text-base font-semibold text-signal">
            Unknown component type: {type}
          </p>
          <p className="mt-1 text-sm text-signal/80">
            This block is not registered in the page builder and was skipped
            safely.
          </p>
        </div>
      </div>
    </section>
  );
}
