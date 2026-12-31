import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { DetailedPackage } from '../data/siteData';

interface PackageCardProps {
  pkg: DetailedPackage;
  index: number;
  highlighted?: boolean;
  ctaLabel: string;
  onSelect: () => void;
}

export function PackageCard({
  pkg,
  index,
  highlighted = false,
  ctaLabel,
  onSelect,
}: PackageCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-3xl border p-7 transition-colors ${
        highlighted
          ? 'border-violet-500/40 bg-iris-50/70'
          : 'border-line bg-white'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-violet-600">
            Pacote 0{index + 1}
          </span>
          {highlighted && (
            <span className="text-xs font-semibold text-plum-900">
              Operação completa
            </span>
          )}
        </div>

        <h3 className="mt-2 font-display text-2xl font-bold text-plum-900">
          {pkg.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {pkg.tagline}
        </p>

        <div className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
          <p className="text-ink-muted">
            <span className="font-semibold text-plum-900">Indicado para:</span>{' '}
            {pkg.profile}
          </p>
          <p className="text-ink-muted">
            <span className="font-semibold text-plum-900">Dor resolvida:</span>{' '}
            {pkg.painSolved}
          </p>
        </div>

        <div className="mt-5 border-t border-line pt-5">
          <p className="text-xs font-semibold text-ink-subtle">
            Atividades incluídas
          </p>
          <ul className="mt-3 space-y-2 text-sm text-plum-900">
            {pkg.activities.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 rounded-2xl border border-line bg-white/80 p-4 text-xs leading-relaxed text-ink-muted">
          <span className="font-semibold text-plum-900">Entregáveis:</span>{' '}
          {pkg.deliverables}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-violet-700 transition-colors hover:text-plum-900"
        >
          {expanded ? 'Ocultar detalhes de escopo' : 'Ver frequência, limites e métricas'}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-150 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>

        {expanded && (
          <dl className="fluid-enter mt-4 space-y-2.5 border-t border-line pt-4 text-xs leading-relaxed">
            <div>
              <dt className="font-semibold text-plum-900">Frequência</dt>
              <dd className="text-ink-muted">{pkg.frequency}</dd>
            </div>
            <div>
              <dt className="font-semibold text-plum-900">Canais atendidos</dt>
              <dd className="text-ink-muted">{pkg.channels}</dd>
            </div>
            <div>
              <dt className="font-semibold text-plum-900">Limites operacionais</dt>
              <dd className="text-ink-muted">{pkg.limits}</dd>
            </div>
            <div>
              <dt className="font-semibold text-plum-900">Dependências do cliente</dt>
              <dd className="text-ink-muted">{pkg.clientDependencies}</dd>
            </div>
            <div>
              <dt className="font-semibold text-plum-900">Indicadores acompanhados</dt>
              <dd className="text-ink-muted">{pkg.metrics}</dd>
            </div>
            <div>
              <dt className="font-semibold text-plum-900">Possibilidades de expansão</dt>
              <dd className="text-ink-muted">{pkg.expansion}</dd>
            </div>
          </dl>
        )}
      </div>

      <button
        type="button"
        onClick={onSelect}
        className={`mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold transition-all duration-150 ${
          highlighted
            ? 'bg-gold-500 text-plum-900 hover:bg-gold-400'
            : 'bg-plum-900 text-white hover:bg-violet-600'
        }`}
      >
        {ctaLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}
