import { BENCHMARK_SOURCES, BENCHMARK_STEPS } from '../data/siteData';

export function BenchmarkSection() {
  return (
    <section className="border-b border-line bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-violet-600">
              Benchmarking e inteligência de mercado
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
              Não trabalhamos apenas com métricas isoladas.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Cruzamos o histórico próprio da empresa com referências externas
              identificadas por fonte, período e fórmula — separando sempre
              dados observados das recomendações da consultoria.
            </p>

            <ol className="mt-7 divide-y divide-line border-y border-line text-sm">
              {BENCHMARK_STEPS.map((step, idx) => (
                <li key={step} className="flex items-center gap-3 py-3 text-plum-900">
                  <span className="font-mono text-xs font-semibold text-violet-600 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-semibold text-ink-subtle">
              Referências externas utilizadas quando adequadas ao contexto
            </p>

            <div className="grid gap-4">
              {BENCHMARK_SOURCES.map((source) => (
                <article
                  key={source.name}
                  className="rounded-2xl border border-line bg-canvas-soft p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-plum-900">
                      {source.name}
                    </h3>
                    <span className="text-xs font-medium text-violet-700">
                      Fonte externa de referência
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-plum-900">
                    {source.scope}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {source.note}
                  </p>
                </article>
              ))}
            </div>

            <div className="rounded-2xl border border-line bg-white p-5 text-xs leading-relaxed text-ink-subtle">
              Critério metodológico: nunca exibimos benchmark externo sem fonte,
              não comparamos indicadores com denominadores diferentes e não
              tratamos médias de mercado como metas garantidas.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
