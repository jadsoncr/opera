import { ArrowRight } from 'lucide-react';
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
  return (
    <article className={`border-t py-8 ${highlighted ? 'border-plum-900' : 'border-line'}`}>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4">
          <p className="text-sm font-semibold text-violet-600 tabular-nums">
            0{index + 1}
          </p>
          <h3 className="mt-2 font-display text-[1.375rem] font-semibold text-plum-900">
            {pkg.name}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {pkg.tagline}
          </p>
        </div>

        <dl className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
          <div>
            <dt className="text-sm font-semibold text-plum-900">Para quem é</dt>
            <dd className="mt-1.5 text-base leading-relaxed text-ink-muted">
              {pkg.profile}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-plum-900">Necessidade que atende</dt>
            <dd className="mt-1.5 text-base leading-relaxed text-ink-muted">
              {pkg.painSolved}
            </dd>
          </div>
        </dl>

        <div className="lg:col-span-3">
          <button
            type="button"
            onClick={onSelect}
            className={highlighted ? 'btn-primary w-full' : 'btn-secondary w-full'}
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
