import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';

type DemoTab =
  | 'calendario'
  | 'copy'
  | 'roteiro'
  | 'fluxo'
  | 'link'
  | 'benchmark';

const TABS: { id: DemoTab; label: string }[] = [
  { id: 'calendario', label: 'Calendário Editorial' },
  { id: 'copy', label: 'Copy Antes & Depois' },
  { id: 'roteiro', label: 'Roteiro de Reels' },
  { id: 'fluxo', label: 'Comentário → Direct' },
  { id: 'link', label: 'Link Rastreável' },
  { id: 'benchmark', label: 'Benchmarking' },
];

export function ExecutionShowcase() {
  const [activeTab, setActiveTab] = useState<DemoTab>('calendario');

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap gap-2 border-b border-line pb-4"
        role="tablist"
        aria-label="Demonstrações de entrega OPERADigi"
      >
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-plum-900 text-white'
                  : 'bg-canvas-soft text-ink-muted hover:bg-iris-100 hover:text-plum-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_12px_40px_-28px_rgba(38,5,71,0.16)] sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
          <span className="font-medium text-violet-600">
            Material demonstrativo
          </span>
          <span>Exemplo verificável de execução · Sem dados de clientes inventados</span>
        </div>

        <div key={activeTab} className="fluid-enter">
          {activeTab === 'calendario' && <CalendarDemo />}
          {activeTab === 'copy' && <CopyDemo />}
          {activeTab === 'roteiro' && <ScriptDemo />}
          {activeTab === 'fluxo' && <FlowDemo />}
          {activeTab === 'link' && <LinkDemo />}
          {activeTab === 'benchmark' && <BenchmarkDemo />}
        </div>
      </div>
    </div>
  );
}

function CalendarDemo() {
  const items = [
    { dia: 'Segunda', formato: 'Carrossel educativo', tema: 'O que verificar antes de visitar um apartamento na planta', objetivo: 'Objeção e autoridade' },
    { dia: 'Quarta', formato: 'Reels 45s', tema: 'Tour objetivo mostrando insolação, planta e vaga coberta', objetivo: 'Despertar interesse' },
    { dia: 'Quinta', formato: 'Sequência Stories', tema: 'Destaque de 2 imóveis disponíveis + enquete de preferência', objetivo: 'Interação direta' },
    { dia: 'Sexta', formato: 'Post comercial', tema: 'Resumo da oportunidade com palavra-chave para Direct', objetivo: 'Encaminhamento' },
  ];

  return (
    <div className="space-y-4">
      <h3 className="font-display text-xl font-bold text-plum-900">
        Exemplo de semana editorial — Vertical Imobiliária
      </h3>
      <div className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <div key={item.dia} className="grid gap-2 py-4 sm:grid-cols-12 sm:items-center sm:gap-4">
            <span className="font-display text-sm font-semibold text-plum-900 sm:col-span-2">
              {item.dia}
            </span>
            <span className="text-xs font-medium text-violet-600 sm:col-span-3">
              {item.formato}
            </span>
            <span className="text-sm text-ink-muted sm:col-span-5">
              {item.tema}
            </span>
            <span className="text-xs text-ink-subtle sm:col-span-2 sm:text-right">
              {item.objetivo}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CopyDemo() {
  return (
    <div className="space-y-5">
      <h3 className="font-display text-xl font-bold text-plum-900">
        Copy antes e depois da otimização comercial
      </h3>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-canvas-soft p-5">
          <p className="text-xs font-semibold text-ink-subtle">
            Antes — Comunicação genérica
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            "Venha conferir esse lindo apartamento! Ótima localização, excelente
            oportunidade imperdível. Entre em contato agora mesmo pelo WhatsApp
            para mais informações. Não perca!"
          </p>
          <p className="mt-4 text-xs text-ink-subtle">
            Problema: não diz para quem é, não responde dúvidas práticas e não
            rastreia o interesse.
          </p>
        </div>

        <div className="rounded-xl border border-violet-600/30 bg-iris-50 p-5">
          <p className="text-xs font-semibold text-violet-600">
            Depois — Estrutura OPERADigi
          </p>
          <p className="mt-3 text-sm leading-relaxed text-plum-900">
            "Para quem trabalha perto do centro e precisa de silêncio à noite:
            apartamento de 2 quartos com janela acústica, 1 vaga coberta e
            condomínio enxuto. Quer receber a ficha completa e o valor
            atualizado? Comente FICHA que enviamos o link direto no seu Direct."
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-violet-700">
            <Check className="h-3.5 w-3.5" />
            Público claro, benefício concreto e próximo passo rastreável.
          </p>
        </div>
      </div>
    </div>
  );
}

function ScriptDemo() {
  const blocks = [
    { tempo: '00–05s', etapa: 'Gancho', fala: '"Antes de marcar visita em qualquer apartamento de 2 quartos, olhe primeiro para estas 3 medidas."' },
    { tempo: '05–20s', etapa: 'Demonstração', fala: 'Mostrar circulação da sala, incidência de luz da manhã e profundidade real da varanda em tomadas curtas.' },
    { tempo: '20–35s', etapa: 'Contexto prático', fala: '"Aqui a cozinha já integra sem perder área de serviço separada — ideal para quem faz home office."' },
    { tempo: '35–45s', etapa: 'Chamada comercial', fala: '"Se quiser ver planta, metragem e condições, comente PLANTA que eu te envio o link organizado."' },
  ];

  return (
    <div className="space-y-4">
      <h3 className="font-display text-xl font-bold text-plum-900">
        Roteiro objetivo para Reels (45 segundos)
      </h3>
      <div className="divide-y divide-line border-y border-line">
        {blocks.map((b) => (
          <div key={b.tempo} className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4">
            <span className="font-mono text-xs font-semibold text-violet-600 tabular-nums sm:col-span-2">
              {b.tempo}
            </span>
            <span className="text-sm font-semibold text-plum-900 sm:col-span-3">
              {b.etapa}
            </span>
            <p className="text-sm leading-relaxed text-ink-muted sm:col-span-7">
              {b.fala}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FlowDemo() {
  const steps = [
    { step: '1', title: 'Comentário no post', detail: 'Visitante comenta a palavra-chave definida (ex.: "FICHA" ou "LINK").' },
    { step: '2', title: 'Resposta pública', detail: 'Comentário recebe aviso cordial indicando que a mensagem foi enviada.' },
    { step: '3', title: 'Mensagem no Direct', detail: 'Entrega automática do resumo + botão com link comercial rastreável.' },
    { step: '4', title: 'Destino organizado', detail: 'Direcionamento ao WhatsApp da equipe ou página do produto.' },
  ];

  return (
    <div className="space-y-5">
      <h3 className="font-display text-xl font-bold text-plum-900">
        Fluxo de comentário para Direct (conforme homologação)
      </h3>
      <div className="grid gap-4 md:grid-cols-4">
        {steps.map((s, idx) => (
          <div key={s.step} className="relative rounded-xl border border-line bg-canvas-soft p-4">
            <span className="font-mono text-xs font-semibold text-violet-600">
              Passo {s.step}
            </span>
            <p className="mt-2 font-display text-sm font-bold text-plum-900">
              {s.title}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              {s.detail}
            </p>
            {idx < steps.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-ink-subtle md:block"
              />
            )}
          </div>
        ))}
      </div>
      <p className="text-xs text-ink-subtle">
        Observação: a ativação de automações depende das APIs e integrações
        homologadas na conta do cliente.
      </p>
    </div>
  );
}

function LinkDemo() {
  const parts = [
    { segment: 'utm_source=instagram', meaning: 'Canal de origem do clique' },
    { segment: 'utm_medium=reels_organico', meaning: 'Formato que gerou o acesso' },
    { segment: 'utm_campaign=imovel_jardim_104', meaning: 'Oferta ou imóvel específico' },
    { segment: 'utm_content=roteiro_planta', meaning: 'Peça exata comparada no painel' },
  ];

  return (
    <div className="space-y-5">
      <h3 className="font-display text-xl font-bold text-plum-900">
        Anatomia de um link comercial rastreável
      </h3>
      <div className="overflow-x-auto rounded-xl border border-line bg-plum-950 p-4 font-mono text-xs leading-relaxed text-white sm:text-sm">
        <span>https://suaempresa.com.br/imovel-104?</span>
        <span className="text-gold-400">utm_source=instagram</span>
        <span>&amp;</span>
        <span className="text-iris-400">utm_medium=reels_organico</span>
        <span>&amp;</span>
        <span className="text-gold-400">utm_campaign=imovel_jardim_104</span>
        <span>&amp;</span>
        <span className="text-iris-400">utm_content=roteiro_planta</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {parts.map((p) => (
          <div key={p.segment} className="rounded-xl border border-line bg-canvas-soft px-4 py-3">
            <p className="font-mono text-xs font-medium text-violet-600">
              {p.segment}
            </p>
            <p className="mt-1 text-xs text-ink-muted">{p.meaning}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BenchmarkDemo() {
  const rows = [
    { criterio: 'Frequência semanal', concorrenteA: 'Irregular (1–2 posts)', concorrenteB: 'Diária, sem foco', recomendacao: 'Cadência fixa de 4 peças úteis/semana' },
    { criterio: 'Chamada comercial', concorrenteA: '"Chame no WhatsApp"', concorrenteB: 'Link único na bio', recomendacao: 'Palavra-chave + link rastreável por oferta' },
    { criterio: 'Conteúdo em vídeo', concorrenteA: 'Fotos estáticas', concorrenteB: 'Tendências sem contexto', recomendacao: 'Roteiros curtos tirando objeções reais' },
  ];

  return (
    <div className="space-y-4">
      <h3 className="font-display text-xl font-bold text-plum-900">
        Estrutura de relatório comparativo (Benchmarking)
      </h3>
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b border-line bg-canvas-soft text-xs font-medium text-ink-subtle">
            <tr>
              <th className="px-4 py-3">Critério avaliado</th>
              <th className="px-4 py-3">Referência A</th>
              <th className="px-4 py-3">Referência B</th>
              <th className="px-4 py-3 text-violet-700">Direcionamento OPERADigi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r.criterio}>
                <td className="px-4 py-3.5 font-semibold text-plum-900">{r.criterio}</td>
                <td className="px-4 py-3.5 text-ink-muted">{r.concorrenteA}</td>
                <td className="px-4 py-3.5 text-ink-muted">{r.concorrenteB}</td>
                <td className="px-4 py-3.5 font-medium text-violet-700">{r.recomendacao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
