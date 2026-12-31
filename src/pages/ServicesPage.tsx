import { Check } from 'lucide-react';
import { EditorialCover } from '../components/EditorialCover';
import { EvaluationForm } from '../components/EvaluationForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { VeracityMatrix } from '../components/VeracityMatrix';
import { RadarArticle } from '../data/editorialData';
import {
  COMMERCIAL_MODEL,
  SERVICE_AREAS,
  SERVICES_FAQ,
} from '../data/siteData';

const SERVICE_COVER_MAP: Record<string, RadarArticle['coverMotif']> = {
  inteligencia: 'dialogue',
  criacao: 'grid',
  distribuicao: 'layers',
  analise: 'bars',
};

export function ServicesPage() {
  return (
    <main>
      <section className="border-b border-line bg-white tech-grid-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-medium text-violet-600">
            Serviços e pacotes de operação digital
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-plum-900">
            Quatro competências para assumir sua operação com escopo claro.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Não vendemos licenças de software nem prometemos fazer tudo sem
            limites. Cada contrato define implantação, mensalidade, entregáveis
            e responsabilidades.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="divide-y divide-line border-y border-line">
            {SERVICE_AREAS.map((area) => (
              <article
                key={area.id}
                className="grid gap-8 py-12 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-5">
                  <EditorialCover
                    motif={SERVICE_COVER_MAP[area.id] ?? 'waves'}
                    aspectClass="aspect-[16/9]"
                    alt={area.title}
                    className="mb-5"
                  />
                  <span className="font-mono text-xs font-semibold text-violet-600 tabular-nums">
                    {area.index}
                  </span>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-plum-900">
                    {area.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {area.summary}
                  </p>
                  <div className="mt-5 rounded-2xl border border-line bg-canvas-soft p-4">
                    <p className="text-xs font-semibold text-violet-700">
                      Entregáveis
                    </p>
                    <p className="mt-1 text-sm text-plum-900">
                      {area.deliverables}
                    </p>
                  </div>
                </div>

                <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-2xl border border-line bg-white p-4 text-sm text-plum-900"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
              Como funciona o modelo comercial
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Todos os contratos possuem escopo personalizado e não exibimos
              preços públicos antes do diagnóstico inicial.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {COMMERCIAL_MODEL.map((stage, idx) => (
              <div key={stage.title} className="rounded-3xl border border-line bg-white p-6">
                <span className="font-mono text-xs font-semibold text-violet-600">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-plum-900">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="mb-6 font-display text-2xl font-bold text-plum-900">
              Classificação de capacidades e homologação
            </h3>
            <VeracityMatrix />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            Perguntas frequentes sobre contratação
          </h2>
          <div className="mt-8">
            <FaqAccordion items={SERVICES_FAQ} />
          </div>
        </div>
      </section>

      <EvaluationForm defaultSegment="Imobiliária" />
    </main>
  );
}
