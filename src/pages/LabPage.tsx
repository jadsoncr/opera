import { ArrowRight, Check, Copy } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  COPY_COMPARISONS,
  MATURITY_QUESTIONS,
  PRESENCE_CHECKLIST_ITEMS,
} from '../data/editorialData';
import { PageRoute } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

type LabToolId =
  | 'maturidade'
  | 'ticket'
  | 'checklist'
  | 'planejador'
  | 'analisador';

const TOOLS: { id: LabToolId; label: string }[] = [
  { id: 'maturidade', label: 'Diagnóstico de maturidade' },
  { id: 'ticket', label: 'Simulador de ticket médio' },
  { id: 'checklist', label: 'Checklist de presença' },
  { id: 'planejador', label: 'Planejador semanal' },
  { id: 'analisador', label: 'Analisador de comunicação' },
];

const CHECKLIST_STORAGE = 'operadigi_checklist_v1';

interface LabPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  initialTool?: LabToolId;
}

export function LabPage({ onNavigate, initialTool = 'maturidade' }: LabPageProps) {
  const [activeTool, setActiveTool] = useState<LabToolId>(initialTool);

  return (
    <main>
      <section className="border-b border-line bg-white tech-grid-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-medium text-violet-600">
            Laboratório OPERADigi · Sem cadastro
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.1rem,4.1vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-plum-900">
            Ferramentas práticas para entender melhor sua operação de marketing.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Experimente diagnósticos, simuladores e checklists diretamente no
            navegador. Todos entregam resultado imediato sem exigir cadastro.
          </p>

          <div
            className="mt-10 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Ferramentas do Laboratório OPERADigi"
          >
            {TOOLS.map((tool) => {
              const isActive = tool.id === activeTool;
              return (
                <button
                  key={tool.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTool(tool.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-plum-900 text-white'
                      : 'border border-line bg-white text-ink-muted hover:bg-canvas-soft hover:text-plum-900'
                  }`}
                >
                  {tool.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-canvas-soft py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div key={activeTool} className="fluid-enter rounded-3xl border border-line bg-white p-6 sm:p-10">
            {activeTool === 'maturidade' && (
              <MaturityDiagnostic onNavigate={onNavigate} />
            )}
            {activeTool === 'ticket' && (
              <TicketSimulator onNavigate={onNavigate} />
            )}
            {activeTool === 'checklist' && (
              <PresenceChecklist onNavigate={onNavigate} />
            )}
            {activeTool === 'planejador' && (
              <WeeklyPlanner onNavigate={onNavigate} />
            )}
            {activeTool === 'analisador' && (
              <CopyAnalyzer onNavigate={onNavigate} />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function MaturityDiagnostic({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const totalAnswered = Object.keys(answers).length;
  const complete = totalAnswered === MATURITY_QUESTIONS.length;

  const scoresByArea = useMemo(() => {
    const areas = ['Estratégia', 'Conteúdo', 'Distribuição', 'Dados'] as const;
    return areas.map((area) => {
      const qs = MATURITY_QUESTIONS.filter((q) => q.area === area);
      const sum = qs.reduce((acc, q) => acc + (answers[q.id] ?? 0), 0);
      const max = qs.length * 2;
      return { area, pct: Math.round((sum / max) * 100) };
    });
  }, [answers]);

  const totalPct = useMemo(() => {
    const sum = Object.values(answers).reduce((a, b) => a + b, 0);
    return Math.round((sum / (MATURITY_QUESTIONS.length * 2)) * 100);
  }, [answers]);

  const handleSelect = (id: string, value: number) => {
    setAnswers((prev) => {
      const next = { ...prev, [id]: value };
      if (Object.keys(next).length === MATURITY_QUESTIONS.length) {
        trackEvent('lab_tool_complete', { tool: 'maturidade' });
      }
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
          Diagnóstico de maturidade do marketing
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Responda as 8 perguntas para identificar o que já está organizado e
          onde existem gargalos na sua operação.
        </p>
      </div>

      <div className="divide-y divide-line border-y border-line">
        {MATURITY_QUESTIONS.map((q) => (
          <div
            key={q.id}
            className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="max-w-xl">
              <span className="text-xs font-semibold text-violet-600">
                {q.area}
              </span>
              <p className="mt-1 text-sm font-medium text-plum-900 sm:text-base">
                {q.question}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              {[
                { label: 'Não', val: 0 },
                { label: 'Em parte', val: 1 },
                { label: 'Sim', val: 2 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleSelect(q.id, opt.val)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    answers[q.id] === opt.val
                      ? 'bg-violet-600 text-white'
                      : 'border border-line bg-canvas-soft text-ink-muted hover:text-plum-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {complete ? (
        <div className="fluid-enter rounded-3xl bg-plum-900 p-7 text-white">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-gold-500">
                Resultado do diagnóstico
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold">
                {totalPct >= 75
                  ? 'Operação estruturada com espaço para otimização'
                  : totalPct >= 40
                  ? 'Operação em construção — há pontos de atrito claros'
                  : 'Operação vulnerável ao improviso e falta de tempo'}
              </h3>
            </div>
            <span className="font-mono text-3xl font-bold text-gold-500 tabular-nums">
              {totalPct}%
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            {scoresByArea.map((s) => (
              <div key={s.area} className="rounded-2xl bg-white/10 p-4">
                <p className="text-xs text-white/75">{s.area}</p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums">
                  {s.pct}%
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-gold-500"
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contato')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-plum-900 hover:bg-gold-400"
            >
              Avaliar esses gargalos com a OPERADigi
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="cursor-pointer rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Refazer diagnóstico
            </button>
          </div>
        </div>
      ) : (
        <p className="text-xs text-ink-subtle">
          Respondidas: {totalAnswered} de {MATURITY_QUESTIONS.length}. Complete
          todas para ver a leitura por área.
        </p>
      )}
    </div>
  );
}

function TicketSimulator({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [revenue, setRevenue] = useState(48000);
  const [orders, setOrders] = useState(160);
  const [customers, setCustomers] = useState(120);
  const [ticketDeltaPct, setTicketDeltaPct] = useState(10);

  const avgTicket = orders > 0 ? revenue / orders : 0;
  const revPerCustomer = customers > 0 ? revenue / customers : 0;
  const purchaseFreq = customers > 0 ? orders / customers : 0;
  const projectedTicket = avgTicket * (1 + ticketDeltaPct / 100);
  const projectedRevenue = projectedTicket * orders;
  const fmt = (v: number) =>
    v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
          Simulador de ticket médio e receita por cliente
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Ajuste os valores do seu período para calcular métricas básicas e
          simular cenários — sem promessa de resultado automático.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-sm">
          <span className="font-medium text-plum-900">Receita no período (R$)</span>
          <input
            type="number"
            min={0}
            value={revenue}
            onChange={(e) => setRevenue(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1.5 w-full rounded-xl border border-line-strong px-3.5 py-2.5 font-mono text-sm tabular-nums"
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-plum-900">Nº de pedidos / negócios</span>
          <input
            type="number"
            min={1}
            value={orders}
            onChange={(e) => setOrders(Math.max(1, Number(e.target.value) || 1))}
            className="mt-1.5 w-full rounded-xl border border-line-strong px-3.5 py-2.5 font-mono text-sm tabular-nums"
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-plum-900">Clientes únicos</span>
          <input
            type="number"
            min={1}
            value={customers}
            onChange={(e) => setCustomers(Math.max(1, Number(e.target.value) || 1))}
            className="mt-1.5 w-full rounded-xl border border-line-strong px-3.5 py-2.5 font-mono text-sm tabular-nums"
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-plum-900">Variação hipotética (%)</span>
          <input
            type="number"
            min={-50}
            max={100}
            value={ticketDeltaPct}
            onChange={(e) => setTicketDeltaPct(Number(e.target.value) || 0)}
            className="mt-1.5 w-full rounded-xl border border-line-strong px-3.5 py-2.5 font-mono text-sm tabular-nums"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-canvas-soft p-5">
          <p className="text-xs text-ink-subtle">Ticket médio por pedido</p>
          <p className="mt-1 font-mono text-2xl font-bold text-plum-900 tabular-nums">
            {fmt(avgTicket)}
          </p>
          <p className="mt-1 text-xs text-ink-subtle">Receita ÷ pedidos</p>
        </div>
        <div className="rounded-2xl border border-line bg-canvas-soft p-5">
          <p className="text-xs text-ink-subtle">Receita média por cliente</p>
          <p className="mt-1 font-mono text-2xl font-bold text-plum-900 tabular-nums">
            {fmt(revPerCustomer)}
          </p>
          <p className="mt-1 text-xs text-ink-subtle">
            Frequência média: {purchaseFreq.toFixed(2).replace('.', ',')} pedido(s)
          </p>
        </div>
        <div className="rounded-2xl border border-violet-500/30 bg-iris-50 p-5">
          <p className="text-xs font-semibold text-violet-700">
            Cenário ({ticketDeltaPct >= 0 ? '+' : ''}
            {ticketDeltaPct}% no ticket)
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-plum-900 tabular-nums">
            {fmt(projectedRevenue)}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Novo ticket hipotético: {fmt(projectedTicket)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('solucoes')}
        className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-violet-700 hover:text-plum-900"
      >
        Ver como acompanhamos indicadores na prática
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function PresenceChecklist({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(CHECKLIST_STORAGE);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(CHECKLIST_STORAGE, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const count = PRESENCE_CHECKLIST_ITEMS.filter((i) => checked[i.id]).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            Checklist de presença digital
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Seu progresso fica salvo neste navegador para você revisar quando quiser.
          </p>
        </div>
        <span className="font-mono text-lg font-bold text-violet-600 tabular-nums">
          {count}/{PRESENCE_CHECKLIST_ITEMS.length}
        </span>
      </div>

      <div className="divide-y divide-line border-y border-line">
        {PRESENCE_CHECKLIST_ITEMS.map((item) => {
          const isDone = Boolean(checked[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className="flex w-full cursor-pointer items-center gap-3.5 py-4 text-left"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                  isDone
                    ? 'border-violet-600 bg-violet-600 text-white'
                    : 'border-line-strong bg-white'
                }`}
              >
                {isDone && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className="text-xs font-semibold text-violet-600 w-24 shrink-0">
                {item.category}
              </span>
              <span
                className={`text-sm sm:text-base ${
                  isDone ? 'text-ink-subtle line-through' : 'text-plum-900'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onNavigate('contato')}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-plum-900 hover:bg-gold-400"
      >
        Quero ajuda para estruturar os itens pendentes
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function WeeklyPlanner({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [segment, setSegment] = useState<'Imobiliária' | 'E-commerce'>('Imobiliária');
  const [copied, setCopied] = useState(false);

  const plan =
    segment === 'Imobiliária'
      ? [
          { dia: 'Segunda', formato: 'Carrossel', objetivo: 'Objeção de compra/locação', tema: '3 pontos para avaliar antes de agendar visita', cta: 'Comente CHECKLIST' },
          { dia: 'Quarta', formato: 'Reels 45s', objetivo: 'Demonstração prática', tema: 'Tour objetivo: luz natural, planta e vaga', cta: 'Comente FICHA' },
          { dia: 'Quinta', formato: 'Stories', objetivo: 'Interação direta', tema: '2 imóveis da semana + enquete de bairro', cta: 'Link direto WhatsApp' },
          { dia: 'Sexta', formato: 'Post comercial', objetivo: 'Oportunidade foco', tema: 'Resumo de diferencial e faixa de perfil', cta: 'Link rastreável UTM' },
        ]
      : [
          { dia: 'Segunda', formato: 'Carrossel', objetivo: 'Educação de uso', tema: 'Como escolher o modelo ideal sem errar medida', cta: 'Salve para comparar' },
          { dia: 'Quarta', formato: 'Reels 30s', objetivo: 'Problema e solução', tema: 'Produto resolvendo gargalo prático em uso real', cta: 'Comente LINK' },
          { dia: 'Quinta', formato: 'Stories', objetivo: 'Oferta da semana', tema: 'Curadoria de 3 itens prioritários com benefício claro', cta: 'Link rastreável por item' },
          { dia: 'Sexta', formato: 'Post comparativo', objetivo: 'Quebra de objeção', tema: 'Dúvidas frequentes de envio, troca e garantia', cta: 'Link da coleção' },
        ];

  const handleCopy = async () => {
    const text = [
      `Planejamento semanal — ${segment} (OPERADigi Laboratório)`,
      ...plan.map((p) => `${p.dia} | ${p.formato} | ${p.tema} | CTA: ${p.cta}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      trackEvent('lab_tool_complete', { tool: 'planejador', segment });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            Planejador semanal de conteúdo
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Escolha o segmento para gerar uma estrutura editorial pronta para
            copiar e adaptar.
          </p>
        </div>

        <div className="flex gap-2">
          {(['Imobiliária', 'E-commerce'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSegment(s)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
                segment === s
                  ? 'bg-plum-900 text-white'
                  : 'border border-line bg-canvas-soft text-ink-muted'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-line border-y border-line">
        {plan.map((row) => (
          <div key={row.dia} className="grid gap-2 py-4 sm:grid-cols-12 sm:items-center sm:gap-4">
            <span className="font-display text-sm font-bold text-plum-900 sm:col-span-2">
              {row.dia}
            </span>
            <span className="text-xs font-semibold text-violet-600 sm:col-span-2">
              {row.formato}
            </span>
            <span className="text-sm text-plum-900 sm:col-span-5">
              {row.tema}
            </span>
            <span className="text-xs text-ink-subtle sm:col-span-3 sm:text-right">
              {row.cta}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-plum-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-600"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Plano copiado' : 'Copiar planejamento'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate(segment === 'Imobiliária' ? 'imobiliarias' : 'ecommerce')}
          className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-violet-700 hover:text-plum-900"
        >
          Prefere que a OPERADigi execute?
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function CopyAnalyzer({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const [selectedId, setSelectedId] = useState(COPY_COMPARISONS[0].id);
  const current =
    COPY_COMPARISONS.find((c) => c.id === selectedId) ?? COPY_COMPARISONS[0];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
          Analisador de comunicação
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Compare uma mensagem genérica com uma copy orientada às necessidades
          do público.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {COPY_COMPARISONS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedId(c.id)}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
              selectedId === c.id
                ? 'bg-violet-600 text-white'
                : 'border border-line bg-canvas-soft text-ink-muted'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-canvas-soft p-6">
          <p className="text-xs font-semibold text-ink-subtle">
            Copy genérica
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            “{current.generic}”
          </p>
        </div>
        <div className="rounded-2xl border border-violet-500/30 bg-iris-50 p-6">
          <p className="text-xs font-semibold text-violet-700">
            Copy orientada ao público
          </p>
          <p className="mt-3 text-sm leading-relaxed text-plum-900">
            “{current.improved}”
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-5">
        <p className="text-xs font-semibold text-ink-subtle">
          O que mudou na prática
        </p>
        <ul className="mt-3 space-y-2 text-sm text-plum-900">
          {current.improvements.map((imp) => (
            <li key={imp} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
              <span>{imp}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('radar')}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-plum-900"
      >
        Ler análises de copywriting no Radar
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
