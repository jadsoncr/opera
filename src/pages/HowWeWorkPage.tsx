import { ArrowRight, Check, FlaskConical } from 'lucide-react';
import { EditorialCover } from '../components/EditorialCover';
import { EvaluationForm } from '../components/EvaluationForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { HubPreview } from '../components/HubPreview';
import { VeracityMatrix } from '../components/VeracityMatrix';
import {
  MEASUREMENT_FRAMEWORK,
  METHODOLOGY_CYCLE,
  PageRoute,
  SERVICE_AREAS,
  SERVICES_FAQ,
} from '../data/siteData';

interface HowWeWorkPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function HowWeWorkPage({ onNavigate }: HowWeWorkPageProps) {
  return (
    <main>
      <section className="border-b border-line bg-white tech-grid-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-violet-600">
                Como trabalhamos
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.1rem,4.1vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-plum-900">
                Marketing que entende o cliente. Dados que orientam a evolução.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Não vendemos uma lista solta de serviços. Operamos em um ciclo
                contínuo que conecta a voz do consumidor ao planejamento, à execução
                e à evolução dos resultados comerciais.
              </p>
            </div>
            <div className="lg:col-span-5">
              <EditorialCover
                motif="waves"
                aspectClass="aspect-[16/10]"
                alt="Mesa editorial de planejamento e direção criativa em luz natural"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ciclo de 4 momentos */}
      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            Nosso ciclo contínuo de operação
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_CYCLE.map((stage) => (
              <div
                key={stage.step}
                className="rounded-3xl border border-line bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold text-violet-600 tabular-nums">
                  {stage.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-plum-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* As 4 frentes de trabalho */}
      <section className="border-b border-line bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
              As quatro frentes executadas
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('laboratorio')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-plum-900"
            >
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              Testar ferramentas no Laboratório
            </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SERVICE_AREAS.map((area) => (
              <article
                key={area.id}
                className="rounded-3xl border border-line bg-canvas-soft p-7"
              >
                <span className="font-mono text-xs font-semibold text-violet-600">
                  {area.index}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-plum-900">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{area.summary}</p>
                <ul className="mt-5 grid gap-2 border-t border-line pt-4 sm:grid-cols-2">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-plum-900"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dimensões de mensuração com rigor de cálculo */}
      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
              O que medimos para orientar decisões reais
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Acompanhamos experiência, reputação e valor econômico com rigor
              nos denominadores — sem prometer metas irreais.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-white">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-line bg-canvas-soft text-xs font-semibold text-ink-subtle">
                <tr>
                  <th className="px-6 py-4">Dimensão</th>
                  <th className="px-6 py-4">Indicadores acompanhados</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {MEASUREMENT_FRAMEWORK.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-6 py-4 font-display font-bold text-plum-900">
                      {row.dimension}
                    </td>
                    <td className="px-6 py-4 text-ink-muted">
                      {row.indicators}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3 text-xs leading-relaxed text-ink-muted">
            <div className="rounded-2xl border border-line bg-white p-4">
              <span className="font-semibold text-plum-900">
                Ticket médio por pedido:
              </span>{' '}
              receita total dividida pelo número de pedidos.
            </div>
            <div className="rounded-2xl border border-line bg-white p-4">
              <span className="font-semibold text-plum-900">
                Receita média por cliente:
              </span>{' '}
              receita total dividida por clientes únicos (exige identificação individual).
            </div>
            <div className="rounded-2xl border border-line bg-white p-4">
              <span className="font-semibold text-plum-900">LTV:</span> valor
              econômico estimado ao longo do relacionamento — exige histórico de compras.
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ink-subtle">
            Receita por cliente e LTV não são obtidos apenas com cliques ou GMV
            isolado. Para imobiliárias, complementamos com conversão de contato
            em visita, visita em proposta, tempo de resposta e satisfação de
            compradores, locatários e proprietários conforme os dados disponíveis.
          </p>
        </div>
      </section>

      {/* Cantinhos Hub como demonstração secundária */}
      <section className="border-b border-line bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-violet-600">
              Infraestrutura interna de apoio
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-plum-900 sm:text-3xl">
              Cantinhos Hub: nossa base operacional interna
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Não é um software comercializado como SaaS. É a estrutura que
              apoia nossa equipe na organização de catálogo, postagens, links e
              indicadores disponíveis.
            </p>
          </div>
          <div className="mt-8">
            <HubPreview />
          </div>
          <div className="mt-14">
            <VeracityMatrix />
          </div>
        </div>
      </section>

      {/* Homologações e FAQ */}
      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            Perguntas frequentes sobre escopo e homologação
          </h2>
          <div className="mt-8">
            <FaqAccordion items={SERVICES_FAQ} />
          </div>
          <div className="mt-10">
            <button
              type="button"
              onClick={() => onNavigate('solucoes')}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-violet-700 hover:text-plum-900"
            >
              Ver soluções para Imobiliárias e E-commerce
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <EvaluationForm defaultSegment="Imobiliária" />
    </main>
  );
}
