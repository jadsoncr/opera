import {
  ArrowRight,
  Check,
  FlaskConical,
} from 'lucide-react';
import { EditorialCover } from '../components/EditorialCover';
import { EvaluationForm } from '../components/EvaluationForm';
import { OperaDigiLogo } from '../components/OperaDigiLogo';
import { RADAR_ARTICLES } from '../data/editorialData';
import {
  BUYER_PAINS_THREE,
  METHODOLOGY_CYCLE,
  OUTCOME_DIMENSIONS,
  PageRoute,
} from '../data/siteData';
import { trackEvent } from '../utils/analytics';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenArticle: (articleId: string) => void;
  selectedPainIds: string[];
  onTogglePain: (id: string) => void;
}

export function HomePage({
  onNavigate,
  onOpenArticle,
  selectedPainIds,
  onTogglePain,
}: HomePageProps) {
  const featuredArticles = RADAR_ARTICLES.slice(0, 3);

  return (
    <main>
      {/* 1. Hero — Posicionamento maduro e diferenciado */}
      <section className="relative overflow-hidden border-b border-line bg-white tech-grid-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-violet-600">
                Marketing digital terceirizado
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4.3vw,3.65rem)] font-bold leading-[1.06] tracking-tight text-plum-900">
                Seu marketing está ajudando seus clientes a confiar, comprar e voltar?
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                A OPERADigi assume sua operação de marketing digital, conectando
                estratégia, conteúdo, relacionamento e análise de dados.
              </p>
              <p className="mt-2.5 max-w-xl text-base font-medium text-plum-900">
                Para fortalecer sua marca, melhorar a experiência dos
                consumidores e desenvolver o valor dos seus clientes.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('click_primary_cta', { source: 'home_hero' });
                    onNavigate('contato');
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold-500 px-6 py-3.5 text-sm font-bold text-plum-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-400"
                >
                  Quero avaliar minha operação
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('como-trabalhamos')}
                  className="cursor-pointer whitespace-nowrap rounded-full border border-line-strong bg-white px-5 py-3 text-sm font-semibold text-plum-900 transition-colors hover:bg-canvas-soft"
                >
                  Como trabalhamos
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-34px_rgba(33,23,53,0.2)]">
                <div className="relative">
                  <EditorialCover
                    motif="dialogue"
                    aspectClass="aspect-[16/9]"
                    roundedClass="rounded-none"
                    alt="Estrategistas da OPERADigi conduzindo reunião de diagnóstico e escuta do cliente"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-900/75 via-plum-900/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <p className="font-display text-sm font-bold tracking-wide">
                        Ciclo OPERADigi
                      </p>
                      <p className="text-xs text-white/85">
                        Sua operação digital. Nossa execução.
                      </p>
                    </div>
                    <OperaDigiLogo variant="mark" className="h-7 w-auto shrink-0" />
                  </div>
                </div>
                <div className="p-6 sm:p-7">

                  <ol className="mt-3 divide-y divide-line">
                    {METHODOLOGY_CYCLE.map((stage) => (
                      <li key={stage.step} className="flex items-start gap-3 py-3.5">
                        <span className="mt-0.5 font-mono text-xs font-semibold text-violet-600 tabular-nums">
                          {stage.step}
                        </span>
                        <div>
                          <p className="font-display text-sm font-bold text-plum-900">
                            {stage.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                            {stage.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Identificação — Três problemas centrais na voz do comprador */}
      <section className="border-b border-line bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
              Você reconhece alguma dessas situações?
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              Clique nos pontos presentes hoje para destacá-los na avaliação.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BUYER_PAINS_THREE.map((pain) => {
              const isSelected = selectedPainIds.includes(pain.id);
              return (
                <button
                  key={pain.id}
                  type="button"
                  onClick={() => onTogglePain(pain.id)}
                  aria-pressed={isSelected}
                  className={`flex h-full cursor-pointer flex-col justify-between rounded-3xl border p-7 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-violet-500 bg-iris-50'
                      : 'border-line bg-white hover:border-line-strong hover:bg-canvas-soft'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-violet-600">
                        {pain.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          isSelected
                            ? 'border-violet-600 bg-violet-600 text-white'
                            : 'border-line-strong bg-white'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </div>
                    <p className="mt-4 font-display text-lg font-semibold leading-snug text-plum-900">
                      {pain.quote}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-ink-muted">
                    {pain.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Solução + Resultados acompanhados (Experiência, Reputação, Valor) */}
      <section className="border-b border-line bg-canvas-soft py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
                Assumimos seu marketing para melhorar a experiência que sua marca entrega.
              </h2>
            </div>
            <div className="space-y-3 text-base leading-relaxed text-ink-muted lg:col-span-6">
              <p>
                A OPERADigi estuda o comportamento do consumidor, planeja a
                comunicação, produz conteúdo, executa campanhas, organiza
                interações e acompanha os indicadores.
              </p>
              <p className="font-medium text-plum-900">
                O objetivo é conectar o que sua empresa comunica ao que seus
                clientes realmente precisam e esperam.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {OUTCOME_DIMENSIONS.map((dim) => (
              <div
                key={dim.title}
                className="rounded-3xl border border-line bg-white p-7"
              >
                <h3 className="font-display text-xl font-bold text-plum-900">
                  {dim.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {dim.summary}
                </p>
                <p className="mt-5 border-t border-line pt-4 font-mono text-xs text-violet-700">
                  {dim.metrics}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-ink-subtle">
              Indicadores de valor por cliente e LTV dependem de histórico individual disponível.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('como-trabalhamos')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-plum-900"
            >
              Ver metodologia, métricas e infraestrutura
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Segmentos — Imobiliárias (1ª prioridade) e E-commerce (2ª) */}
      <section className="border-b border-line bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
              Soluções focadas no seu segmento
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <article className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white lg:col-span-7">
              <button
                type="button"
                onClick={() => onNavigate('imobiliarias')}
                className="block w-full cursor-pointer text-left"
              >
                <EditorialCover
                  motif="compass"
                  aspectClass="aspect-[16/9]"
                  roundedClass="rounded-none"
                  alt="Chave dourada e planta arquitetônica diante de residência contemporânea iluminada pelo pôr do sol"
                />
              </button>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <span className="text-xs font-semibold text-violet-700">
                    Primeira prioridade
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-plum-900 sm:text-3xl">
                    Marketing para Imobiliárias
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                    Estratégia, comunicação, relacionamento, distribuição,
                    reputação e análise — conectando a experiência de compradores,
                    locatários e proprietários à rotina da imobiliária.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('imobiliarias')}
                  className="mt-7 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-plum-900 transition-colors hover:bg-gold-400"
                >
                  Ver solução imobiliária
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white lg:col-span-5">
              <button
                type="button"
                onClick={() => onNavigate('ecommerce')}
                className="block w-full cursor-pointer text-left"
              >
                <EditorialCover
                  motif="layers"
                  aspectClass="aspect-[16/9]"
                  roundedClass="rounded-none"
                  alt="Caixa de envio aberta com produto, smartphone, etiqueta kraft e fita sobre mesa de pedra clara"
                />
              </button>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <span className="text-xs font-semibold text-ink-subtle">
                    Segunda prioridade
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-plum-900">
                    Marketing para E-commerce
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    Inteligência de produtos, conteúdo, ofertas, relacionamento e
                    análise de recorrência com aderência direta à nossa
                    infraestrutura interna.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('ecommerce')}
                  className="mt-7 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-plum-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-600"
                >
                  Ver solução e-commerce
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Radar OPERADigi — Seleção editorial enxuta */}
      <section className="border-b border-line bg-canvas-soft py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-violet-600">
                Radar OPERADigi
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
                Análises para quem decide com calma.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('laboratorio')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-plum-900"
              >
                <FlaskConical className="h-4 w-4 text-violet-600" aria-hidden="true" />
                Ferramentas práticas
              </button>
              <button
                type="button"
                onClick={() => onNavigate('radar')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-plum-900"
              >
                Abrir revista Radar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <article key={article.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.id)}
                  className="block w-full cursor-pointer text-left"
                >
                  <EditorialCover
                    motif={article.coverMotif}
                    alt={article.title}
                    className="transition-transform duration-200 group-hover:-translate-y-1"
                  />
                </button>
                <div className="mt-4 flex items-center gap-2 text-xs text-ink-subtle">
                  <span className="font-semibold text-violet-600">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readMinutes} min</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-plum-900">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="cursor-pointer text-left group-hover:text-violet-600"
                  >
                    {article.title}
                  </button>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Conversão */}
      <EvaluationForm
        selectedPainIds={selectedPainIds}
        defaultSegment="Imobiliária"
      />
    </main>
  );
}
