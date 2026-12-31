import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarDays,
  Check,
  Clock,
  FlaskConical,
  Layers,
  Link2,
  MessageSquare,
  Newspaper,
  ShoppingBag,
} from 'lucide-react';
import { useState } from 'react';
import { EditorialCover } from '../components/EditorialCover';
import { EvaluationForm } from '../components/EvaluationForm';
import { ExecutionShowcase } from '../components/ExecutionShowcase';
import { OperaDigiLogo } from '../components/OperaDigiLogo';
import { RADAR_ARTICLES } from '../data/editorialData';
import {
  PAIN_POINTS,
  PageRoute,
  PainPoint,
  SERVICE_AREAS,
} from '../data/siteData';
import { trackEvent } from '../utils/analytics';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenArticle: (articleId: string) => void;
  selectedPainIds: string[];
  onTogglePain: (id: string) => void;
}

const PAIN_ICONS: Record<PainPoint['iconKey'], typeof Clock> = {
  clock: Clock,
  calendar: CalendarDays,
  layers: Layers,
  message: MessageSquare,
  link: Link2,
  chart: BarChart3,
};

const QUICK_LAB_ITEMS = [
  'Publicamos toda semana com planejamento aprovado',
  'Usamos links diferentes por oferta ou imóvel',
  'Sabemos quais conteúdos geraram cliques reais',
];

export function HomePage({
  onNavigate,
  onOpenArticle,
  selectedPainIds,
  onTogglePain,
}: HomePageProps) {
  const [quickChecks, setQuickChecks] = useState<number[]>([]);

  const toggleQuick = (idx: number) => {
    setQuickChecks((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const featuredArticles = RADAR_ARTICLES.slice(0, 4);

  return (
    <main>
      {/* 1. Hero — Proposta clara + 3 experiências */}
      <section className="relative overflow-hidden border-b border-line bg-white tech-grid-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-violet-600">
                Operações de marketing digital
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.2rem,4.3vw,3.65rem)] font-bold leading-[1.06] tracking-tight text-plum-900">
                Um lugar para entender, aprender e melhorar seu marketing.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Você cuida da empresa. A{' '}
                <strong className="font-semibold text-plum-900">OPERADigi</strong>{' '}
                assume a operação de marketing — e ainda compartilha análises,
                ideias e ferramentas práticas para apoiar suas decisões.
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
                  Quero terceirizar meu marketing
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('radar')}
                  className="cursor-pointer whitespace-nowrap rounded-full border border-line-strong bg-white px-5 py-3 text-sm font-semibold text-plum-900 transition-colors hover:bg-canvas-soft"
                >
                  Explorar o Radar
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-34px_rgba(33,23,53,0.2)]">
                <div className="h-1.5 w-full brand-capsule-bar" aria-hidden="true" />
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span className="font-display text-sm font-bold text-plum-900">
                      Três caminhos em um só lugar
                    </span>
                    <OperaDigiLogo variant="mark" className="h-8 w-auto shrink-0" />
                  </div>

                  <div className="mt-2 divide-y divide-line">
                    <button
                      type="button"
                      onClick={() => onNavigate('solucoes')}
                      className="group flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left"
                    >
                      <div>
                        <p className="font-display text-base font-bold text-plum-900 group-hover:text-violet-600">
                          Soluções
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          Terceirizamos a operação de marketing para imobiliárias
                          e e-commerce.
                        </p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-subtle group-hover:text-violet-600" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('radar')}
                      className="group flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left"
                    >
                      <div>
                        <p className="flex items-center gap-1.5 font-display text-base font-bold text-plum-900 group-hover:text-violet-600">
                          <Newspaper className="h-4 w-4 text-violet-600" aria-hidden="true" />
                          Radar OPERADigi
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          Ideias, campanhas, comportamento, dados e trilhas de
                          aprendizagem.
                        </p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-subtle group-hover:text-violet-600" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('laboratorio')}
                      className="group flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left"
                    >
                      <div>
                        <p className="flex items-center gap-1.5 font-display text-base font-bold text-plum-900 group-hover:text-violet-600">
                          <FlaskConical className="h-4 w-4 text-gold-500" aria-hidden="true" />
                          Laboratório OPERADigi
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          Diagnósticos, simuladores, checklist e planejador sem
                          cadastro.
                        </p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-subtle group-hover:text-violet-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Identificação — Dores que resolvemos */}
      <section className="border-b border-line bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
                Sua empresa também enfrenta esses desafios?
              </h2>
              <p className="mt-2.5 text-base text-ink-muted">
                Selecione o que acontece hoje para levar direto à conversa.
              </p>
            </div>
            {selectedPainIds.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToSection('avaliacao')}
                className="shrink-0 cursor-pointer text-sm font-semibold text-violet-700 hover:underline"
              >
                Levar {selectedPainIds.length}{' '}
                {selectedPainIds.length === 1 ? 'ponto' : 'pontos'} ao formulário →
              </button>
            )}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PAIN_POINTS.map((pain) => {
              const Icon = PAIN_ICONS[pain.iconKey];
              const isSelected = selectedPainIds.includes(pain.id);
              return (
                <button
                  key={pain.id}
                  type="button"
                  onClick={() => onTogglePain(pain.id)}
                  aria-pressed={isSelected}
                  className={`flex h-full cursor-pointer flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-violet-500 bg-iris-50'
                      : 'border-line bg-white hover:border-line-strong hover:bg-canvas-soft'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon
                        className={`h-5 w-5 ${
                          isSelected ? 'text-violet-600' : 'text-ink-subtle'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                          isSelected
                            ? 'border-violet-600 bg-violet-600 text-white'
                            : 'border-line-strong bg-white'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-plum-900">
                      {pain.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {pain.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Soluções — Como assumimos a operação */}
      <section className="border-b border-line bg-canvas-soft py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
                A OPERADigi assume a operação. Você mantém o foco no negócio.
              </h2>
              <p className="mt-3 text-base text-ink-muted">
                Quatro frentes integradas com escopo claro, sem vender SaaS e
                sem prometer fórmulas mágicas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('solucoes')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-plum-900"
            >
              Ver soluções e infraestrutura
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area.id}
                className="rounded-3xl border border-line bg-white p-6"
              >
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: area.accentHex }}
                  />
                  <span className="font-mono text-xs font-semibold text-violet-600">
                    {area.index}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-plum-900">
                  {area.shortTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {area.summary}
                </p>
                <p className="mt-4 border-t border-line pt-3 text-xs text-plum-900">
                  {area.deliverables}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Segmentos — Imobiliárias e E-commerce */}
      <section className="border-b border-line bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
            Atuação especializada por segmento
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <article className="flex flex-col justify-between rounded-3xl border border-violet-500/30 bg-iris-50/60 p-8 lg:col-span-7 sm:p-10">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-violet-700">
                    Primeira prioridade comercial
                  </span>
                  <Building2 className="h-5 w-5 text-violet-600" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-plum-900 sm:text-3xl">
                  Marketing Digital para Imobiliárias
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Organizamos sua carteira, criamos carrosséis e roteiros de
                  Reels, gerenciamos publicações e rastreamos cliques por imóvel.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('imobiliarias')}
                className="mt-7 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-plum-900 hover:bg-gold-400"
              >
                Conhecer solução imobiliária
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>

            <article className="flex flex-col justify-between rounded-3xl border border-line bg-canvas-soft p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink-subtle">
                    Segunda especialização
                  </span>
                  <ShoppingBag className="h-5 w-5 text-plum-900" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-plum-900">
                  Marketing Digital para E-commerce
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Curadoria de catálogo, copy de vendas, links rastreáveis e
                  acompanhamento de cliques, vendas e comissões disponíveis.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('ecommerce')}
                className="mt-7 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-plum-900 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-600"
              >
                Conhecer solução e-commerce
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Demonstração — Exemplos práticos */}
      <section className="border-b border-line bg-canvas-soft py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
              Veja como transformamos estratégia em execução.
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              Exemplos demonstrativos de calendário, copy, roteiro, automação,
              link rastreável e benchmarking.
            </p>
          </div>
          <div className="mt-10">
            <ExecutionShowcase />
          </div>
        </div>
      </section>

      {/* 6. Radar — Conteúdos editoriais selecionados */}
      <section className="border-b border-line bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-violet-600">
                Radar OPERADigi
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
                Ideias, análises e marketing na prática.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('radar')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-plum-900"
            >
              Ver todas as análises e trilhas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {featuredArticles.map((article) => (
              <article key={article.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.id)}
                  className="block w-full cursor-pointer text-left"
                >
                  <EditorialCover
                    motif={article.coverMotif}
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
                <h3 className="mt-2 font-display text-base font-bold leading-snug text-plum-900">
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

      {/* 7. Laboratório — Ferramenta rápida em destaque */}
      <section className="bg-canvas-soft py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 rounded-3xl bg-plum-900 p-8 text-white sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-gold-500">
                Laboratório OPERADigi
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Teste agora em 10 segundos: sua operação está organizada?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                Experimente ferramentas práticas — sem cadastro — incluindo
                diagnóstico de maturidade, simulador de ticket médio, checklist
                de presença, planejador semanal e analisador de copy.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('laboratorio')}
                className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-plum-900 hover:bg-gold-400"
              >
                Abrir Laboratório completo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 lg:col-span-6">
              {QUICK_LAB_ITEMS.map((item, idx) => {
                const checked = quickChecks.includes(idx);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleQuick(idx)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border px-5 py-4 text-left text-sm transition-colors ${
                      checked
                        ? 'border-gold-500 bg-white/15 text-white'
                        : 'border-white/15 bg-white/5 text-white/85 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        checked
                          ? 'border-gold-500 bg-gold-500 text-plum-900'
                          : 'border-white/30'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span>{item}</span>
                  </button>
                );
              })}
              <p className="pt-2 text-xs text-white/70">
                {quickChecks.length === 3
                  ? 'Boa base! Use o diagnóstico completo no Laboratório para avaliar os 4 pilares.'
                  : `${quickChecks.length}/3 sinais marcados — faça o diagnóstico completo de 8 perguntas no Laboratório.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Conversão */}
      <EvaluationForm
        selectedPainIds={selectedPainIds}
        defaultSegment="Imobiliária"
      />
    </main>
  );
}
