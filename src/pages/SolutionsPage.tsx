import { ArrowRight, Building2, Check, ShoppingBag } from 'lucide-react';
import { BenchmarkSection } from '../components/BenchmarkSection';
import { EvaluationForm } from '../components/EvaluationForm';
import { HubPreview } from '../components/HubPreview';
import { VeracityMatrix } from '../components/VeracityMatrix';
import {
  COMMERCIAL_MODEL,
  PageRoute,
  SERVICE_AREAS,
} from '../data/siteData';
import { trackEvent } from '../utils/analytics';

interface SolutionsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function SolutionsPage({ onNavigate }: SolutionsPageProps) {
  return (
    <main>
      <section className="border-b border-line bg-white tech-grid-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-medium text-violet-600">
            Soluções OPERADigi
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-plum-900">
            Entenda o que podemos assumir pela sua empresa.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Terceirizamos a operação de marketing digital com inteligência
            comercial, criação, distribuição e leitura de dados — com escopo
            personalizado para imobiliárias e e-commerce.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('imobiliarias')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-plum-900 transition-colors hover:bg-gold-400"
            >
              Solução para Imobiliárias
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ecommerce')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-plum-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-600"
            >
              Solução para E-commerce
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
            Escolha seu segmento
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <article className="flex flex-col justify-between rounded-3xl border border-violet-500/30 bg-white p-8 lg:col-span-7 sm:p-10">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-violet-700">
                    Primeira prioridade comercial
                  </span>
                  <Building2 className="h-5 w-5 text-violet-600" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-plum-900 sm:text-3xl">
                  Marketing Digital para Imobiliárias
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Pacotes Vitrine Imobiliária, Imóveis em Movimento e Operação
                  Imobiliária Integrada — com organização da carteira, roteiros
                  para Reels, links de fichas e análise mensal.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('imobiliarias')}
                className="mt-8 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-plum-900 transition-colors hover:bg-gold-400"
              >
                Explorar página de Imobiliárias
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>

            <article className="flex flex-col justify-between rounded-3xl border border-line bg-white p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-ink-subtle">
                    Segunda especialização
                  </span>
                  <ShoppingBag className="h-5 w-5 text-plum-900" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-plum-900">
                  Marketing Digital para E-commerce
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Pacotes Catálogo &amp; Ofertas, Conteúdo &amp; Distribuição e
                  Afiliados &amp; Performance — com curadoria, copy de vendas,
                  links rastreáveis e consolidação de dados disponíveis.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('ecommerce')}
                className="mt-8 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-plum-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-600"
              >
                Explorar página de E-commerce
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-plum-900 sm:text-4xl">
                As quatro frentes da operação
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('servicos')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-plum-900"
            >
              Ver lista completa de atividades
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SERVICE_AREAS.map((area) => (
              <div key={area.id} className="rounded-3xl border border-line bg-canvas-soft p-6">
                <span className="font-mono text-xs font-semibold text-violet-600">
                  {area.index}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-plum-900">
                  {area.shortTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {area.summary}
                </p>
                <p className="mt-4 flex items-start gap-1.5 border-t border-line pt-4 text-xs text-plum-900">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600" />
                  <span>{area.deliverables}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {COMMERCIAL_MODEL.map((stage, i) => (
              <div key={stage.title} className="rounded-3xl border border-line bg-white p-6">
                <span className="font-mono text-xs font-semibold text-violet-600">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-plum-900">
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

      <BenchmarkSection />

      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-violet-600">
              Cantinhos Hub · Infraestrutura interna
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-plum-900 sm:text-4xl">
              Tecnologia própria para sustentar a entrega.
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Não é vendido como SaaS. Apoia nossa equipe na organização de
              produtos, postagens, links comerciais, cliques e indicadores.
            </p>
          </div>
          <div className="mt-8">
            <HubPreview />
          </div>
          <div className="mt-14">
            <VeracityMatrix />
          </div>
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => {
                trackEvent('click_primary_cta', { source: 'solutions_veracity' });
                onNavigate('contato');
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-bold text-plum-900 hover:bg-gold-400"
            >
              Solicitar avaliação personalizada
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <EvaluationForm defaultSegment="Imobiliária" />
    </main>
  );
}
