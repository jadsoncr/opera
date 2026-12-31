import { SERVICE_EXPERIENCE_STEPS } from '../data/siteData';

export function ServiceExperience() {
  return (
    <div>
      <div className="max-w-3xl">
        <h2>Você sabe quem está cuidando da sua operação. E sabe o que está acontecendo.</h2>
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
          A qualidade da prestação faz parte da oferta. O contratante acompanha
          quem executa, como as solicitações entram e o que está em andamento.
          Prazos, metas de qualidade e atendimento contínuo são definidos no
          contrato, conforme a capacidade operacional.
        </p>
      </div>

      <ol className="mt-10 grid gap-6 sm:grid-cols-2">
        {SERVICE_EXPERIENCE_STEPS.map((item) => (
          <li key={item.step} className="border-t border-line pt-5">
            <span className="font-mono text-sm font-semibold text-violet-600 tabular-nums">
              {item.step}
            </span>
            <h3 className="mt-2 text-[1.25rem]">{item.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">
              {item.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
