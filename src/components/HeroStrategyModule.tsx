import { useId, useState, type KeyboardEvent } from 'react';

const PANELS = [
  { id: 'operacao', label: 'Operação' },
  { id: 'imobiliarias', label: 'Imobiliárias' },
  { id: 'ecommerce', label: 'E-commerce' },
] as const;

type PanelId = (typeof PANELS)[number]['id'];

function OperationGraphic() {
  return (
    <svg viewBox="0 0 360 148" className="h-auto w-full" aria-hidden="true">
      <path
        d="M48 74 C 92 28, 132 28, 180 74 C 228 120, 268 120, 312 74"
        fill="none"
        stroke="#8B5CF6"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M48 74 C 92 120, 132 120, 180 74 C 228 28, 268 28, 312 74"
        fill="none"
        stroke="#8B5CF6"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      {[
        { x: 48, label: 'Planejamento' },
        { x: 136, label: 'Conteúdo' },
        { x: 224, label: 'Distribuição' },
        { x: 312, label: 'Evolução' },
      ].map((node, index) => (
        <g key={node.label}>
          <circle cx={node.x} cy="74" r="18" fill="#8B5CF6" fillOpacity="0.12" />
          <circle cx={node.x} cy="74" r="7" fill="#8B5CF6" fillOpacity="0.85" />
          {index === 0 ? <circle cx={node.x + 12} cy="60" r="3.5" fill="#F1BE3B" /> : null}
        </g>
      ))}
    </svg>
  );
}

function RealEstateGraphic() {
  return (
    <svg viewBox="0 0 360 120" className="h-auto w-full" aria-hidden="true">
      <path
        d="M36 62 H324"
        fill="none"
        stroke="#8B5CF6"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      {[36, 132, 228, 324].map((x, index) => (
        <g key={x}>
          <circle cx={x} cy="62" r="16" fill="#8B5CF6" fillOpacity={0.1 + index * 0.04} />
          <circle cx={x} cy="62" r="6" fill="#8B5CF6" />
        </g>
      ))}
      <circle cx="324" cy="42" r="3.5" fill="#F1BE3B" />
      <path
        d="M52 96 C 110 78, 170 110, 228 88 C 270 74, 300 90, 324 84"
        fill="none"
        stroke="#8B5CF6"
        strokeOpacity="0.2"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function EcommerceGraphic() {
  return (
    <svg viewBox="0 0 360 120" className="h-auto w-full" aria-hidden="true">
      <rect x="28" y="28" width="78" height="52" rx="10" fill="#8B5CF6" fillOpacity="0.12" />
      <rect x="141" y="28" width="78" height="52" rx="10" fill="#8B5CF6" fillOpacity="0.16" />
      <rect x="254" y="28" width="78" height="52" rx="10" fill="#8B5CF6" fillOpacity="0.2" />
      <path d="M106 54 H141" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.5" />
      <path d="M219 54 H254" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="67" cy="54" r="6" fill="#8B5CF6" />
      <circle cx="180" cy="54" r="6" fill="#8B5CF6" />
      <circle cx="293" cy="54" r="6" fill="#8B5CF6" />
      <circle cx="318" cy="36" r="3.5" fill="#F1BE3B" />
      <path
        d="M40 100 H320"
        stroke="#8B5CF6"
        strokeOpacity="0.18"
        strokeWidth="1.25"
      />
      {[56, 112, 168, 224, 280].map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy="100"
          r={index === 2 ? 4.5 : 3}
          fill="#8B5CF6"
          fillOpacity={0.35 + index * 0.08}
        />
      ))}
    </svg>
  );
}

function OperationPanel() {
  const items = [
    { title: 'Planejamento', detail: 'Prioridades e objetivos' },
    { title: 'Conteúdo', detail: 'Produção e comunicação' },
    { title: 'Distribuição', detail: 'Canais e relacionamento' },
    { title: 'Evolução', detail: 'Análise e decisões' },
  ];

  return (
    <div>
      <p className="text-sm font-medium text-ink-subtle">Institucional</p>
      <p className="mt-3 text-sm font-semibold tracking-[0.08em] text-violet-600">
        OPERAÇÃO DE MARKETING
      </p>
      <p className="mt-2 font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-plum-900">
        Visão integrada
      </p>
      <div className="mt-5">
        <OperationGraphic />
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
        {items.map((item) => (
          <li key={item.title}>
            <p className="text-sm font-semibold text-plum-900">{item.title}</p>
            <p className="text-sm leading-relaxed text-ink-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm font-medium text-plum-900">Leitura da operação</p>
      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
        Representação gráfica ilustrativa, sem dados de desempenho.
      </p>
    </div>
  );
}

function RealEstatePanel() {
  const steps = [
    { step: '01', label: 'Imóveis' },
    { step: '02', label: 'Conteúdo' },
    { step: '03', label: 'Contatos' },
    { step: '04', label: 'Visitas' },
  ];
  const indicators = ['Imóveis divulgados', 'Cliques e contatos', 'Visitas e propostas'];

  return (
    <div>
      <p className="text-sm font-medium text-ink-subtle">Segmento 1</p>
      <p className="mt-3 text-sm font-semibold tracking-[0.08em] text-violet-600">
        MARKETING IMOBILIÁRIO
      </p>
      <p className="mt-2 font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-plum-900">
        Da carteira à visita
      </p>
      <div className="mt-5">
        <RealEstateGraphic />
      </div>
      <ol className="mt-2 grid grid-cols-4 gap-2">
        {steps.map((item) => (
          <li key={item.step} className="text-center">
            <p className="text-sm font-semibold tabular-nums text-violet-600">{item.step}</p>
            <p className="mt-1 text-sm text-plum-900">{item.label}</p>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-sm font-medium text-plum-900">Indicadores da divulgação</p>
      <ul className="mt-2 space-y-1.5">
        {indicators.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Visitas e propostas dependem dos registros fornecidos pela imobiliária.
      </p>
    </div>
  );
}

function EcommercePanel() {
  const flow = ['Produto', 'Conteúdo', 'Clique'];
  const indicators = [
    { title: 'CTR', detail: 'Interesse' },
    { title: 'Pedidos', detail: 'Conversão' },
    { title: 'Ticket médio', detail: 'Valor' },
    { title: 'Recompra', detail: 'Relacionamento' },
  ];

  return (
    <div>
      <p className="text-sm font-medium text-ink-subtle">Segmento 2</p>
      <p className="mt-3 text-sm font-semibold tracking-[0.08em] text-violet-600">
        MARKETING PARA E-COMMERCE
      </p>
      <p className="mt-2 font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-plum-900">
        Do produto ao pedido
      </p>
      <div className="mt-5">
        <EcommerceGraphic />
      </div>
      <ol className="mt-1 grid grid-cols-3 gap-2 text-center">
        {flow.map((item) => (
          <li key={item} className="text-sm font-medium text-plum-900">
            {item}
          </li>
        ))}
      </ol>
      <p className="mt-5 text-sm font-medium text-plum-900">Indicadores comerciais</p>
      <ul className="mt-3 grid grid-cols-2 gap-3">
        {indicators.map((item) => (
          <li key={item.title} className="border-t border-line pt-2">
            <p className="text-sm font-semibold text-plum-900">{item.title}</p>
            <p className="text-sm text-ink-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Pedidos, ticket médio e recompra dependem das fontes comerciais disponíveis.
      </p>
    </div>
  );
}

export function HeroStrategyModule() {
  const [active, setActive] = useState<PanelId>('operacao');
  const tablistId = useId();
  const activeIndex = PANELS.findIndex((panel) => panel.id === active);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const next = (activeIndex + delta + PANELS.length) % PANELS.length;
    const nextId = PANELS[next].id;
    setActive(nextId);
    requestAnimationFrame(() => {
      document.getElementById(`${tablistId}-${nextId}`)?.focus();
    });
  };

  return (
    <figure className="w-full max-w-[30rem] lg:ml-auto">
      <div className="overflow-hidden rounded-xl border border-line bg-[color-mix(in_srgb,var(--color-canvas-soft)_82%,white)] shadow-[0_10px_30px_rgba(33,23,53,0.05)]">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          <p className="text-sm font-medium text-plum-900">
            {active === 'operacao'
              ? 'Visão da operação'
              : active === 'imobiliarias'
                ? 'Operação imobiliária'
                : 'Operação de e-commerce'}
          </p>
          <p className="text-sm tabular-nums text-ink-subtle">
            {String(activeIndex + 1).padStart(2, '0')} / 03
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Painéis da operação"
          id={tablistId}
          onKeyDown={onKeyDown}
          className="grid grid-cols-3 gap-1 px-3 pt-3 sm:px-4"
        >
          {PANELS.map((panel) => {
            const selected = panel.id === active;
            return (
              <button
                key={panel.id}
                type="button"
                role="tab"
                id={`${tablistId}-${panel.id}`}
                aria-selected={selected}
                aria-controls={`${tablistId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(panel.id)}
                className={`min-h-11 cursor-pointer rounded-full px-2 py-2 text-sm font-semibold transition-colors ${
                  selected
                    ? 'bg-plum-900 text-white'
                    : 'bg-white/70 text-ink-muted hover:text-plum-900'
                }`}
              >
                {panel.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${tablistId}-panel`}
          aria-labelledby={`${tablistId}-${active}`}
          className="fluid-enter px-4 py-5 sm:px-5"
          key={active}
        >
          {active === 'operacao' ? <OperationPanel /> : null}
          {active === 'imobiliarias' ? <RealEstatePanel /> : null}
          {active === 'ecommerce' ? <EcommercePanel /> : null}
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-ink-muted">
        Demonstração ilustrativa. Esquema de apresentação do módulo, sem dados reais.
      </figcaption>
    </figure>
  );
}
