import { Check, Clock, Layers } from 'lucide-react';
import { VERACITY_MATRIX } from '../data/siteData';

export function VeracityMatrix() {
  const groups = [
    { ...VERACITY_MATRIX.hub, icon: Layers, accent: 'text-violet-600', bg: 'bg-white' },
    { ...VERACITY_MATRIX.team, icon: Check, accent: 'text-plum-900', bg: 'bg-white' },
    { ...VERACITY_MATRIX.homologation, icon: Clock, accent: 'text-ink-subtle', bg: 'bg-canvas-soft' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-3">
        {groups.map((group) => {
          const Icon = group.icon;
          return (
            <article
              key={group.title}
              className={`rounded-3xl border border-line p-6 ${group.bg}`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${group.accent}`} aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-plum-900">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-subtle">
                    {group.subtitle}
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 border-t border-line pt-4 text-base text-ink-muted">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500/70"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <p className="text-base leading-relaxed text-ink-muted">
        Compromisso de veracidade comercial: não prometemos vendas garantidas,
        quantidade fixa de leads, viralização nem retorno financeiro certo. Os
        resultados dependem também de preço, estoque, região, mídia e atendimento
        comercial do cliente.
      </p>
    </div>
  );
}
