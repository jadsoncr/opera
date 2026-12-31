import { SERVICE_AREAS } from '../data/siteData';

export function ServiceFronts() {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      {SERVICE_AREAS.map((area) => (
        <article key={area.id} className="border-t border-line pt-5">
          <p className="text-sm font-semibold text-violet-600 tabular-nums">
            {area.index}
          </p>
          <h3 className="mt-2">{area.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {area.summary}
          </p>
          <p className="mt-4 text-base leading-relaxed text-plum-900">
            {area.deliverables}
          </p>
        </article>
      ))}
    </div>
  );
}
