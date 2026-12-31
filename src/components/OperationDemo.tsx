interface OperationDemoProps {
  kicker: string;
  title: string;
  routine: string;
  steps: readonly string[];
  beforeLabel: string;
  before: string;
  afterLabel: string;
  after: string;
  note: string;
  receives: string;
}

export function OperationDemo({
  kicker,
  title,
  routine,
  steps,
  beforeLabel,
  before,
  afterLabel,
  after,
  note,
  receives,
}: OperationDemoProps) {
  return (
    <article className="space-y-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-violet-600">{kicker}</p>
        <h3 className="mt-3">{title}</h3>
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
          {routine}
        </p>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step} className="border-t border-line pt-4">
            <span className="font-mono text-sm font-semibold text-violet-600 tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="mt-2 text-base leading-relaxed text-plum-900">{step}</p>
          </li>
        ))}
      </ol>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="border-t border-line pt-5">
          <p className="text-sm font-semibold text-ink-subtle">{beforeLabel}</p>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">{before}</p>
        </div>
        <div className="border-t border-violet-500 pt-5">
          <p className="text-sm font-semibold text-violet-700">{afterLabel}</p>
          <p className="mt-3 text-base leading-relaxed text-plum-900">{after}</p>
        </div>
      </div>

      <p className="text-base leading-relaxed text-ink-muted">
        Exemplo ilustrativo de copy — não representa cliente, anúncio ou resultado real. {note}
      </p>
      <p className="text-base leading-relaxed text-plum-900">
        <span className="font-semibold">O que o contratante recebe: </span>
        {receives}
      </p>
    </article>
  );
}
