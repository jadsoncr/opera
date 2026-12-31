import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { EvaluationForm } from '../components/EvaluationForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { PackageCard } from '../components/PackageCard';
import {
  COMMERCIAL_MODEL,
  PageRoute,
  REAL_ESTATE_FAQ,
  REAL_ESTATE_PACKAGES,
  REAL_ESTATE_PAINS,
  REAL_ESTATE_SERVICES,
  WEEKLY_ROUTINE,
} from '../data/siteData';
import { trackEvent } from '../utils/analytics';

interface RealEstatePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function RealEstatePage({ onNavigate }: RealEstatePageProps) {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const activeDay = WEEKLY_ROUTINE[activeDayIndex];

  const scrollToForm = (source: string) => {
    trackEvent('click_primary_cta', { source, vertical: 'imobiliarias' });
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
              Marketing digital para imobiliárias · Primeira prioridade comercial
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-plum-900">
              Sua imobiliária tem imóveis para divulgar. Mas quem cuida de toda essa operação?
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              Organizar imóveis, preparar anúncios, produzir criativos, criar
              vídeos, publicar conteúdos, responder interessados e acompanhar
              resultados exige tempo e uma rotina de marketing estruturada. A
              OPERADigi assume essas atividades para que sua equipe concentre
              esforços nos atendimentos e negociações.
            </p>
            <button
              type="button"
              onClick={() => scrollToForm('real_estate_hero')}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-gold-500 px-6 py-3.5 text-sm font-bold text-plum-900 transition-all hover:bg-gold-400"
            >
              Quero terceirizar o marketing da minha imobiliária
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            Dores que a OPERADigi resolve para sua imobiliária
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REAL_ESTATE_PAINS.map((text, idx) => (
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
            O que a OPERADigi faz pela imobiliária
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_ESTATE_SERVICES.map((item, idx) => (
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

      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
              Exemplo de rotina semanal imobiliária
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              A frequência real e os prazos de aprovação são definidos em contrato.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {WEEKLY_ROUTINE.map((day, idx) => (
              <button
                key={day.day}
                type="button"
                onClick={() => setActiveDayIndex(idx)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  idx === activeDayIndex
                    ? 'bg-plum-900 text-white'
                    : 'border border-line bg-white text-ink-muted hover:text-plum-900'
                }`}
              >
                {day.day}
              </button>
            ))}
          </div>
          <div
            key={activeDay.day}
            className="fluid-enter mt-5 rounded-3xl border border-line bg-white p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-plum-900">
              {activeDay.day}: {activeDay.focus}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {activeDay.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-4 text-xs text-plum-900">
              {activeDay.outputs.map((out) => (
                <span key={out} className="inline-flex items-center gap-1.5 font-medium">
                  <Check className="h-3.5 w-3.5 text-violet-600" />
                  {out}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
              Pacotes imobiliários
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Escopos personalizados sem valores públicos. Expanda cada pacote
              para consultar frequência, limites, dependências e indicadores.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {REAL_ESTATE_PACKAGES.map((pkg, i) => (
              <PackageCard
                key={pkg.name}
                pkg={pkg}
                index={i}
                highlighted={i === 2}
                ctaLabel="Solicitar proposta para minha imobiliária"
                onSelect={() => scrollToForm(`package_${pkg.name}`)}
              />
            ))}
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {COMMERCIAL_MODEL.map((stage) => (
              <div key={stage.title} className="rounded-2xl border border-line bg-canvas-soft p-5">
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
            Perguntas frequentes — Imobiliárias
          </h2>
          <div className="mt-8">
            <FaqAccordion items={REAL_ESTATE_FAQ} />
          </div>
        </div>
      </section>

      <EvaluationForm
        defaultSegment="Imobiliária"
        heading="Quer terceirizar o marketing da sua imobiliária?"
        subheading="Conte como divulga sua carteira hoje e quais atividades deseja delegar com processo e acompanhamento."
      />
    </main>
  );
}
