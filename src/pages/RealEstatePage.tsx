import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EvaluationForm } from '../components/EvaluationForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { PackageCard } from '../components/PackageCard';
import {
  CHANNEL_SCOPE_NOTE,
  COMMERCIAL_MODEL,
  PageRoute,
  REAL_ESTATE_CHANNELS,
  REAL_ESTATE_FAQ,
  REAL_ESTATE_METRICS,
  REAL_ESTATE_PACKAGES,
  REAL_ESTATE_PAINS,
} from '../data/siteData';
import { trackAssessmentClick } from '../utils/analytics';

interface RealEstatePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const ANALYSIS_POINTS = [
  'Estoque de imóveis',
  'Prioridades comerciais',
  'Público',
  'Diferenciais dos imóveis',
  'Comunicação atual',
  'Canais utilizados',
  'Dúvidas recorrentes',
  'Informações comerciais disponíveis',
];

export function RealEstatePage({ onNavigate }: RealEstatePageProps) {
  const scrollToForm = (source: string) => {
    trackAssessmentClick(source, { vertical: 'imobiliarias' });
    const el = document.getElementById('avaliacao');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <section className="border-b border-line bg-white">
        <div className="site-container py-14 sm:py-20">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-base font-medium text-ink-muted hover:text-plum-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para início
          </button>
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-medium text-ink-subtle">
              Marketing digital para imobiliárias
            </p>
            <h1 className="mt-3">
              Sua imobiliária tem imóveis para divulgar. Nós organizamos a estratégia e a execução por trás dessa divulgação.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              A OPERADigi organiza e executa a operação de marketing da sua
              imobiliária, conectando planejamento, comunicação, conteúdo,
              distribuição e acompanhamento.
            </p>
            <button
              type="button"
              onClick={() => scrollToForm('real_estate_hero')}
              className="btn-primary mt-8 w-full sm:w-auto"
            >
              Avaliar a operação da minha imobiliária
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <h2>O que costuma travar a operação imobiliária</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {REAL_ESTATE_PAINS.map((pain) => (
              <article key={pain.title} className="border-t border-line pt-5">
                <h3>{pain.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">{pain.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2 className="max-w-3xl">O método aplicado à imobiliária</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            Antes de produzir, a operação observa o contexto comercial da
            carteira. A análise considera:
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {ANALYSIS_POINTS.map((item) => (
              <li key={item} className="border-t border-line pt-3 text-base text-plum-900">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container max-w-3xl">
          <p className="text-sm font-medium text-ink-subtle">Exemplo ilustrativo</p>
          <h2 className="mt-3">Uma imobiliária possui vários imóveis, mas todos recebem a mesma abordagem de divulgação.</h2>
          <dl className="mt-10 space-y-8">
            <div className="border-t border-line pt-5">
              <dt className="font-semibold text-plum-900">Diagnóstico</dt>
              <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                A comunicação não destaca diferenciais e não considera diferentes perfis de compradores.
              </dd>
            </div>
            <div className="border-t border-line pt-5">
              <dt className="font-semibold text-plum-900">Decisão</dt>
              <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                Priorizar imóveis, identificar públicos e desenvolver uma linha editorial.
              </dd>
            </div>
            <div className="border-t border-line pt-5">
              <dt className="font-semibold text-plum-900">Execução</dt>
              <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                Planejar textos, peças, roteiros e calendário de divulgação.
              </dd>
            </div>
            <div className="border-t border-line pt-5">
              <dt className="font-semibold text-plum-900">Acompanhamento</dt>
              <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                Observar alcance, interações, cliques, contatos e informações de CRM quando disponibilizadas.
              </dd>
            </div>
          </dl>
          <p className="mt-8 text-base text-ink-muted">
            Cenário ilustrativo. Não representa cliente, visita, venda ou resultado real.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container grid gap-12 lg:grid-cols-2">
          <div>
            <h2>Canais</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {CHANNEL_SCOPE_NOTE}
            </p>
            <ul className="mt-6 space-y-2 text-base text-plum-900">
              {REAL_ESTATE_CHANNELS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Indicadores</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              A OPERADigi não possui CRM imobiliário próprio. Visitas, propostas
              e vendas só entram com acesso confiável aos registros do contratante.
            </p>
            <ul className="mt-6 space-y-2 text-base text-plum-900">
              {REAL_ESTATE_METRICS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2>Pacotes imobiliários</h2>
          <p className="mt-4 max-w-2xl text-base text-ink-muted">
            As diferenças estão na necessidade da operação, não em uma lista de
            quantidades. Sem valores públicos antes do diagnóstico.
          </p>
          <div className="mt-6">
            {REAL_ESTATE_PACKAGES.map((pkg, i) => (
              <PackageCard
                key={pkg.name}
                pkg={pkg}
                index={i}
                highlighted={i === 2}
                ctaLabel="Avaliar minha operação"
                onSelect={() => scrollToForm(`package_${pkg.name}`)}
              />
            ))}
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {COMMERCIAL_MODEL.map((stage) => (
              <div key={stage.title} className="border-t border-line pt-5">
                <h3>{stage.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container max-w-4xl">
          <h2>Perguntas frequentes — Imobiliárias</h2>
          <div className="mt-8">
            <FaqAccordion items={REAL_ESTATE_FAQ} />
          </div>
        </div>
      </section>

      <EvaluationForm
        heading="Vamos avaliar como sua imobiliária organiza o marketing?"
        subheading="Conte como a carteira é divulgada hoje. O segmento não vem selecionado: escolha a opção que descreve a sua empresa."
      />
    </main>
  );
}
