import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EvaluationForm } from '../components/EvaluationForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { PackageCard } from '../components/PackageCard';
import {
  COMMERCIAL_MODEL,
  ECOMMERCE_FAQ,
  ECOMMERCE_PACKAGES,
  ECOMMERCE_PAINS,
  ECOMMERCE_SERVICES,
  PageRoute,
} from '../data/siteData';
import { trackEvent } from '../utils/analytics';

interface EcommercePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function EcommercePage({ onNavigate }: EcommercePageProps) {
  const scrollToForm = (source: string) => {
    trackEvent('click_primary_cta', { source, vertical: 'ecommerce' });
    const el = document.getElementById('avaliacao');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <section className="border-b border-line bg-white tech-grid-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-violet-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para início
          </button>

          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-medium text-violet-600">
              Marketing digital para e-commerce · Segunda especialização
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-plum-900">
              Sua loja tem produtos para vender. Mas quem cuida da operação de divulgação?
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              Pesquisar produtos, organizar ofertas, criar anúncios, produzir
              conteúdos, publicar e acompanhar resultados exige uma rotina
              constante. A OPERADigi assume essa operação combinando
              inteligência comercial, conteúdo, distribuição, links rastreáveis
              e análise de desempenho.
            </p>
            <button
              type="button"
              onClick={() => scrollToForm('ecommerce_hero')}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold-500 px-6 py-3.5 text-sm font-bold text-plum-900 transition-all hover:bg-gold-400"
            >
              Quero terceirizar o marketing da minha loja
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            Dores comuns em lojas virtuais e afiliados
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ECOMMERCE_PAINS.map((text, idx) => (
              <div key={text} className="rounded-2xl border border-line bg-white p-5">
                <span className="font-mono text-xs font-semibold text-violet-600 tabular-nums">
                  0{idx + 1}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-plum-900">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            Serviços para e-commerce e operações digitais
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ECOMMERCE_SERVICES.map((item, idx) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-2xl border border-line bg-canvas-soft p-4 text-sm text-plum-900"
              >
                <span className="font-mono text-xs font-semibold text-violet-600 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
              Pacotes para e-commerce
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Sem valores fixos antes de entender o catálogo, canais e
              integrações homologadas. Expanda cada opção para ver o escopo.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ECOMMERCE_PACKAGES.map((pkg, i) => (
              <PackageCard
                key={pkg.name}
                pkg={pkg}
                index={i}
                highlighted={i === 2}
                ctaLabel="Estruturar minha operação de e-commerce"
                onSelect={() => scrollToForm(`package_${pkg.name}`)}
              />
            ))}
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {COMMERCIAL_MODEL.map((stage) => (
              <div key={stage.title} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="font-display text-base font-bold text-plum-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            Perguntas frequentes — E-commerce
          </h2>
          <div className="mt-8">
            <FaqAccordion items={ECOMMERCE_FAQ} />
          </div>
        </div>
      </section>

      <EvaluationForm
        defaultSegment="E-commerce"
        heading="Quer estruturar a operação de divulgação da sua loja?"
        subheading="Conte como trabalha seu catálogo hoje e quais atividades deseja terceirizar."
      />
    </main>
  );
}
