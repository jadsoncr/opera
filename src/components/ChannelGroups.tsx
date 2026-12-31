import { CHANNEL_GROUPS, CHANNEL_SCOPE_NOTE } from '../data/siteData';

export function ChannelGroups() {
  return (
    <div>
      <div className="divide-y divide-line border-y border-line">
        {CHANNEL_GROUPS.map((group) => (
          <article key={group.id} className="grid gap-6 py-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3>{group.title}</h3>
              <p className="mt-3 text-base text-ink-muted">
                {group.platforms.join(' · ')}
              </p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-8">
              {group.activities.map((activity) => (
                <li key={activity} className="text-base leading-relaxed text-plum-900">
                  {activity}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-muted">
        {CHANNEL_SCOPE_NOTE} A presença de uma plataforma nesta lista não
        significa integração automática nem homologação de todos os recursos.
      </p>
    </div>
  );
}
