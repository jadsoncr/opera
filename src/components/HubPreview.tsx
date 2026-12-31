import { ArrowUpRight, BarChart3, Check, FileText, Layers, Link2, LineChart, Wallet } from 'lucide-react';
import { useState } from 'react';
import { HUB_SCREENS } from '../data/siteData';

const SCREEN_ICONS: Record<string, typeof Layers> = {
  catalogo: Layers,
  estudio: FileText,
  engajamento: Link2,
  financeiro: Wallet,
  graficos: LineChart,
  visao: BarChart3,
};

export function HubPreview() {
  const [activeId, setActiveId] = useState<string>('catalogo');
  const activeScreen = HUB_SCREENS.find((s) => s.id === activeId) ?? HUB_SCREENS[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="grid lg:grid-cols-12">
        <div className="border-b border-line bg-canvas-soft p-4 sm:p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
          <p className="mb-3 text-xs font-semibold text-ink-subtle">
            Painéis da infraestrutura interna
          </p>
          <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1" role="tablist" aria-label="Telas do Cantinhos Hub">
            {HUB_SCREENS.map((screen) => {
              const Icon = SCREEN_ICONS[screen.id] ?? Layers;
              const isActive = screen.id === activeId;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(screen.id)}
                  className={`flex w-full cursor-pointer items-start gap-3 rounded-xl px-3.5 py-3 text-left transition-colors duration-150 ${
                    isActive
                      ? 'bg-white text-plum-900 shadow-sm ring-1 ring-line-strong'
                      : 'text-ink-muted hover:bg-white/70 hover:text-plum-900'
                  }`}
                >
                  <Icon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isActive ? 'text-violet-600' : 'text-ink-subtle'
                    }`}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">
                      {screen.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-subtle">
                      {screen.benefit}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-ink-subtle">
            Não vendemos o Cantinhos Hub como SaaS. É a base interna usada pela
            OPERADigi para executar com organização e clareza.
          </p>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
          <div key={activeId} className="fluid-enter">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-plum-900">
                  {activeScreen.title}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {activeScreen.benefit}
                </p>
              </div>
              <span className="text-xs text-ink-subtle">
                Cantinhos Hub · Visão demonstrativa
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">
              {activeScreen.description}
            </p>

            <div className="mt-6">
              {activeId === 'catalogo' && <CatalogoPanel />}
              {activeId === 'estudio' && <EstudioPanel />}
              {activeId === 'engajamento' && <EngajamentoPanel />}
              {activeId === 'financeiro' && <FinanceiroPanel />}
              {activeId === 'graficos' && <GraficosPanel />}
              {activeId === 'visao' && <VisaoGeralPanel />}
            </div>
          </div>

          <p className="mt-6 border-t border-line/70 pt-3 text-xs text-ink-subtle">
            {activeScreen.note}
          </p>
        </div>
      </div>
    </div>
  );
}

function CatalogoPanel() {
  const rows = [
    { item: 'Apt. 3 dormitórios — Jardim Paulista', cat: 'Imóvel destaque', canal: 'Instagram · WhatsApp', estado: 'Em pauta' },
    { item: 'Kit Organizador Modular 6 peças', cat: 'Oferta principal', canal: 'Reels · Link bio', estado: 'Publicado' },
    { item: 'Cobertura Duplex — Área Gourmet', cat: 'Lançamento', canal: 'Carrossel · Direct', estado: 'Em revisão' },
    { item: 'Luminária LED de Mesa Recarregável', cat: 'Afiliado', canal: 'Stories · Catálogo', estado: 'Agendado' },
  ];

  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-canvas-soft/60">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="border-b border-line text-xs font-medium text-ink-subtle">
          <tr>
            <th className="px-4 py-3">Item / Oferta</th>
            <th className="px-4 py-3">Categoria</th>
            <th className="px-4 py-3">Distribuição</th>
            <th className="px-4 py-3 text-right">Etapa</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/80 text-plum-900">
          {rows.map((r) => (
            <tr key={r.item} className="hover:bg-white/70">
              <td className="px-4 py-3 font-medium">{r.item}</td>
              <td className="px-4 py-3 text-ink-muted">{r.cat}</td>
              <td className="px-4 py-3 text-xs text-ink-muted">{r.canal}</td>
              <td className="px-4 py-3 text-right text-xs font-semibold text-violet-600">
                {r.estado}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EstudioPanel() {
  const schedule = [
    { dia: 'Seg · 10h', formato: 'Carrossel', titulo: '3 pontos para avaliar antes de financiar', etapa: 'Aprovado' },
    { dia: 'Qua · 18h', formato: 'Reels', titulo: 'Tour de 45s: varanda integrada e iluminação', etapa: 'Roteiro pronto' },
    { dia: 'Qui · 12h', formato: 'Stories', titulo: 'Seleção semanal de ofertas com link direto', etapa: 'Agendado' },
    { dia: 'Sex · 16h', formato: 'Post estático', titulo: 'Comparativo: compra direta vs. encomenda', etapa: 'Em criação' },
  ];

  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-canvas-soft/60">
      {schedule.map((item) => (
        <div
          key={item.titulo}
          className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
              <span className="font-mono tabular-nums">{item.dia}</span>
              <span aria-hidden="true">·</span>
              <span>{item.formato}</span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-plum-900">
              {item.titulo}
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-violet-600">
            {item.etapa === 'Aprovado' && <Check className="h-3.5 w-3.5" />}
            {item.etapa}
          </span>
        </div>
      ))}
    </div>
  );
}

function EngajamentoPanel() {
  const links = [
    { slug: 'opd.to/imv-104', destino: 'WhatsApp · Corretor plantão', cliques: 284, direct: 46 },
    { slug: 'opd.to/kit-org', destino: 'Página de produto · Loja', cliques: 412, direct: 61 },
    { slug: 'opd.to/tour-cob', destino: 'Agendamento de visita', cliques: 169, direct: 29 },
    { slug: 'opd.to/guia-fin', destino: 'Checklist para comprador', cliques: 98, direct: 18 },
  ];

  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-canvas-soft/60">
      <table className="w-full min-w-[500px] text-left text-sm">
        <thead className="border-b border-line text-xs font-medium text-ink-subtle">
          <tr>
            <th className="px-4 py-3">Link comercial</th>
            <th className="px-4 py-3">Destino configurado</th>
            <th className="px-4 py-3 text-right">Cliques (exemplo)</th>
            <th className="px-4 py-3 text-right">Via Direct</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/80">
          {links.map((l) => (
            <tr key={l.slug} className="hover:bg-white/70">
              <td className="px-4 py-3 font-mono text-xs font-medium text-violet-600">
                {l.slug}
              </td>
              <td className="px-4 py-3 text-ink-muted">{l.destino}</td>
              <td className="px-4 py-3 text-right font-mono text-xs font-semibold text-plum-900 tabular-nums">
                {l.cliques}
              </td>
              <td className="px-4 py-3 text-right font-mono text-xs text-ink-muted tabular-nums">
                {l.direct}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FinanceiroPanel() {
  const entries = [
    { origem: 'Catálogo próprio — Destaque semana 1', pedidos: '14 registros', valor: 'R$ 3.480,00' },
    { origem: 'Campanha Reels — Linha organização', pedidos: '9 registros', valor: 'R$ 1.890,00' },
    { origem: 'Links de afiliados consolidados', pedidos: '22 comissões', valor: 'R$ 642,50' },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-line bg-canvas-soft/60 p-4">
          <p className="text-xs text-ink-subtle">Vendas registradas</p>
          <p className="mt-1 font-mono text-xl font-semibold text-plum-900 tabular-nums">
            R$ 5.370,00
          </p>
          <p className="mt-1 text-xs text-ink-subtle">Exemplo de período</p>
        </div>
        <div className="rounded-xl border border-line bg-canvas-soft/60 p-4">
          <p className="text-xs text-ink-subtle">Comissões disponíveis</p>
          <p className="mt-1 font-mono text-xl font-semibold text-plum-900 tabular-nums">
            R$ 642,50
          </p>
          <p className="mt-1 text-xs text-ink-subtle">Quando integrável</p>
        </div>
        <div className="rounded-xl border border-line bg-canvas-soft/60 p-4">
          <p className="text-xs text-ink-subtle">Itens com retorno</p>
          <p className="mt-1 font-mono text-xl font-semibold text-violet-600 tabular-nums">
            45
          </p>
          <p className="mt-1 text-xs text-ink-subtle">Rastreados por origem</p>
        </div>
      </div>

      <div className="divide-y divide-line rounded-xl border border-line bg-white">
        {entries.map((entry) => (
          <div key={entry.origem} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
            <div>
              <p className="font-medium text-plum-900">{entry.origem}</p>
              <p className="text-xs text-ink-subtle">{entry.pedidos}</p>
            </div>
            <span className="font-mono text-xs font-semibold text-plum-900 tabular-nums">
              {entry.valor}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GraficosPanel() {
  const weeks = [
    { label: 'Sem 1', carrossel: 42, reels: 65 },
    { label: 'Sem 2', carrossel: 58, reels: 78 },
    { label: 'Sem 3', carrossel: 51, reels: 88 },
    { label: 'Sem 4', carrossel: 70, reels: 96 },
  ];

  return (
    <div className="rounded-xl border border-line bg-canvas-soft/60 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-plum-900">
          Comparativo de cliques por formato (dados ilustrativos)
        </p>
        <div className="flex items-center gap-4 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-violet-600" aria-hidden="true" />
            Reels
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-gold-500" aria-hidden="true" />
            Carrossel
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 420 170"
        className="mt-5 h-44 w-full"
        role="img"
        aria-label="Gráfico comparativo ilustrativo entre cliques em Reels e Carrosséis ao longo de quatro semanas"
      >
        {[0, 40, 80, 120].map((y) => (
          <line
            key={y}
            x1="28"
            y1={140 - y}
            x2="404"
            y2={140 - y}
            stroke="#E6E0EF"
            strokeWidth="1"
          />
        ))}
        {weeks.map((w, i) => {
          const baseX = 56 + i * 92;
          const rHeight = w.reels * 1.1;
          const cHeight = w.carrossel * 1.1;
          return (
            <g key={w.label}>
              <rect
                x={baseX}
                y={140 - rHeight}
                width="24"
                height={rHeight}
                rx="4"
                fill="#5E1D9C"
              />
              <rect
                x={baseX + 30}
                y={140 - cHeight}
                width="24"
                height={cHeight}
                rx="4"
                fill="#F5B400"
              />
              <text
                x={baseX + 27}
                y="158"
                textAnchor="middle"
                className="fill-[#786A89] text-[11px]"
              >
                {w.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function VisaoGeralPanel() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-line bg-canvas-soft/60 p-4">
          <p className="text-xs text-ink-subtle">Publicações no ciclo</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-plum-900 tabular-nums">
            16
          </p>
          <p className="mt-1 text-xs text-ink-subtle">Grade planejada e executada</p>
        </div>
        <div className="rounded-xl border border-line bg-canvas-soft/60 p-4">
          <p className="text-xs text-ink-subtle">Links comerciais ativos</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-plum-900 tabular-nums">
            12
          </p>
          <p className="mt-1 text-xs text-ink-subtle">Direcionando para contato</p>
        </div>
        <div className="rounded-xl border border-line bg-canvas-soft/60 p-4">
          <p className="text-xs text-ink-subtle">Cliques consolidados</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-violet-600 tabular-nums">
            963
          </p>
          <p className="mt-1 text-xs text-ink-subtle">Amostra demonstrativa</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-plum-900">
            Recomendação para o próximo ciclo
          </p>
          <p className="mt-0.5 text-sm text-ink-muted">
            Priorizar roteiros curtos respondendo objeções de entrada e manter links
            específicos nos Stories de quinta-feira.
          </p>
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-violet-600" />
      </div>
    </div>
  );
}
