import realEstateImg from '../../assets/images/editorial_realestate_award_1798678913466.jpg';
import ecommerceImg from '../../assets/images/editorial_ecommerce_symbol_1798678913819.jpg';

export function OperationBoard() {
  return (
    <div
      role="img"
      aria-label="Quadro de planejamento e execução da operação de marketing"
      className="flex h-full w-full flex-col bg-canvas-soft p-4 sm:p-5"
    >
      <p className="text-sm font-medium text-ink-muted">Demonstração ilustrativa</p>
      <div className="mt-3 flex flex-col gap-3">
        <section className="border-t border-line pt-3">
          <p className="text-sm font-semibold text-violet-600">Briefing</p>
          <p className="mt-2 text-base font-medium leading-snug text-plum-900">
            Público, mensagem e prioridade do ciclo
          </p>
          <ul className="mt-3 space-y-1.5 text-base leading-relaxed text-ink-muted">
            <li>Quem precisa ser alcançado</li>
            <li>O que a empresa pode comunicar</li>
            <li>O que entra primeiro</li>
          </ul>
        </section>
        <section className="border-t border-line pt-3">
          <p className="text-sm font-semibold text-violet-600">Calendário</p>
          <ul className="mt-3 space-y-2.5 text-base">
            <li className="border-b border-line pb-2">
              <span className="block font-medium text-plum-900">Segunda</span>
              <span className="text-ink-muted">Imóvel ou produto em destaque</span>
            </li>
            <li className="border-b border-line pb-2">
              <span className="block font-medium text-plum-900">Quarta</span>
              <span className="text-ink-muted">Dúvida recorrente do público</span>
            </li>
            <li>
              <span className="block font-medium text-plum-900">Sexta</span>
              <span className="text-ink-muted">Oferta e chamada para contato</span>
            </li>
          </ul>
        </section>
        <section className="border-t border-line pt-3">
          <p className="text-sm font-semibold text-violet-600">Em produção</p>
          <p className="mt-2 text-base text-plum-900">Copy · Peça · Distribuição</p>
        </section>
      </div>
    </div>
  );
}

export function CampaignBoard() {
  return (
    <div
      role="img"
      aria-label="Demonstração editorial de conteúdo útil transformado em campanha"
      className="flex h-full w-full flex-col justify-between bg-white p-5 sm:p-7"
    >
      <p className="text-sm font-medium text-ink-muted">Demonstração ilustrativa</p>
      <div className="mt-5">
        <p className="text-sm font-semibold text-violet-600">Conteúdo útil</p>
        <p className="mt-3 max-w-md font-display text-[1.65rem] font-semibold leading-snug text-plum-900 sm:text-[1.85rem]">
          O que avaliar antes de decidir
        </p>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
          Uma peça que organiza a escolha sustenta a campanha com mais clareza
          do que um anúncio genérico.
        </p>
      </div>
      <div className="mt-8 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
        <p className="text-base leading-relaxed text-plum-900">
          <span className="font-semibold">Oferta.</span> Produto ou imóvel em contexto, com o diferencial visível.
        </p>
        <p className="text-base leading-relaxed text-plum-900">
          <span className="font-semibold">Distribuição.</span> Uma mensagem, três canais.
        </p>
      </div>
    </div>
  );
}

export function ContentBoard() {
  return (
    <div
      role="img"
      aria-label="Formatos de conteúdo com aplicações ilustrativas para imobiliárias e e-commerce"
      className="flex h-full w-full flex-col bg-white p-5"
    >
      <p className="text-sm font-medium text-ink-muted">Aplicação ilustrativa</p>
      <div className="mt-5 grid flex-1 gap-6 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-violet-600">Imobiliárias</p>
          <ul className="mt-3 space-y-3 text-base leading-relaxed text-plum-900">
            <li>
              <span className="block text-sm text-ink-muted">Carrossel</span>
              Três dúvidas antes de comprar
            </li>
            <li>
              <span className="block text-sm text-ink-muted">Vídeo curto</span>
              O imóvel em 40 segundos
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-violet-600">E-commerce</p>
          <ul className="mt-3 space-y-3 text-base leading-relaxed text-plum-900">
            <li>
              <span className="block text-sm text-ink-muted">Post estático</span>
              O detalhe que muda a decisão
            </li>
            <li>
              <span className="block text-sm text-ink-muted">Stories</span>
              Pergunta do dia e link direto
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export function CommentsBoard() {
  return (
    <div
      role="img"
      aria-label="Comentários ilustrativos identificados por segmento e tema"
      className="flex h-full w-full flex-col justify-center bg-canvas-soft px-5 py-6 sm:px-7"
    >
      <p className="text-sm font-medium text-ink-muted">Exemplos fictícios</p>
      <div className="mt-5 space-y-5">
        <blockquote>
          <p className="text-sm font-semibold text-violet-600">Imobiliárias · Prazo</p>
          <p className="mt-1 font-display text-lg leading-snug text-plum-900">
            “Quando o imóvel fica disponível para visita?”
          </p>
        </blockquote>
        <blockquote>
          <p className="text-sm font-semibold text-violet-600">Imobiliárias · Medida</p>
          <p className="mt-1 font-display text-lg leading-snug text-plum-900">
            “A sala comporta mesa de trabalho?”
          </p>
        </blockquote>
        <blockquote>
          <p className="text-sm font-semibold text-violet-600">E-commerce · Entrega</p>
          <p className="mt-1 font-display text-lg leading-snug text-plum-900">
            “O prazo do produto vale para a minha região?”
          </p>
        </blockquote>
      </div>
    </div>
  );
}

export function AnalyticsBoard() {
  return (
    <div
      role="img"
      aria-label="Indicadores agrupados em marketing, comercial e cliente"
      className="flex h-full w-full flex-col justify-center bg-white p-5 sm:p-6"
    >
      <p className="text-sm font-medium text-ink-muted">Leitura ilustrativa, sem números</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <div className="border-t border-line pt-3">
          <p className="text-sm font-semibold text-violet-600">Marketing</p>
          <p className="mt-2 text-base leading-relaxed text-plum-900">Cliques</p>
          <p className="text-base leading-relaxed text-plum-900">Conversões</p>
        </div>
        <div className="border-t border-line pt-3">
          <p className="text-sm font-semibold text-violet-600">Comercial</p>
          <p className="mt-2 text-base leading-relaxed text-plum-900">Receita</p>
          <p className="text-base leading-relaxed text-plum-900">Pedidos</p>
        </div>
        <div className="border-t border-line pt-3">
          <p className="text-sm font-semibold text-violet-600">Cliente</p>
          <p className="mt-2 text-base leading-relaxed text-plum-900">Ticket médio</p>
          <p className="text-base leading-relaxed text-plum-900">Recorrência</p>
        </div>
      </div>
    </div>
  );
}

export function RealEstateWeekBoard() {
  return (
    <div
      role="img"
      aria-label="Calendário semanal de divulgação imobiliária com fotografia de imóvel"
      className="grid h-full w-full bg-white md:grid-cols-5"
    >
      <div className="overflow-hidden md:col-span-2">
        <img
          src={realEstateImg}
          alt=""
          className="h-full min-h-36 w-full object-cover"
        />
      </div>
      <div className="flex flex-col justify-center p-5 md:col-span-3">
        <p className="text-sm font-medium text-ink-muted">Demonstração ilustrativa</p>
        <p className="mt-3 text-sm font-semibold text-violet-600">Semana prevista</p>
        <ul className="mt-3 space-y-2 text-base leading-relaxed text-plum-900">
          <li>Segunda · imóvel destaque e link</li>
          <li>Quarta · dúvida de compra ou locação</li>
          <li>Sexta · tour curto com roteiro</li>
        </ul>
      </div>
    </div>
  );
}

export function LinksFlowBoard() {
  const steps = [
    'Publicação',
    'Link rastreável',
    'Página de destino',
    'Registro de clique',
  ];
  return (
    <div
      role="img"
      aria-label="Fluxo editorial de publicação, link rastreável, destino e registro de clique"
      className="flex h-full w-full flex-col justify-center bg-white px-5 py-6"
    >
      <p className="text-sm font-medium text-ink-muted">Demonstração ilustrativa</p>
      <ol className="mt-5 flex flex-col gap-3 md:flex-row md:items-center">
        {steps.map((step, index) => (
          <li key={step} className="flex flex-1 items-center gap-3">
            <span className="text-base font-medium text-plum-900">{step}</span>
            {index < steps.length - 1 && (
              <span aria-hidden="true" className="text-ink-muted">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function RealEstateSegmentPhoto() {
  return (
    <img
      src={realEstateImg}
      alt="Residência contemporânea usada como referência visual do mercado imobiliário"
      width={1376}
      height={768}
      className="h-full w-full object-cover"
      loading="lazy"
      decoding="async"
    />
  );
}

export function EcommerceSegmentBoard() {
  return (
    <div
      role="img"
      aria-label="Produto em contexto de catálogo, conteúdo comercial e distribuição"
      className="grid h-full w-full bg-white md:grid-cols-5"
    >
      <div className="overflow-hidden md:col-span-2">
        <img
          src={ecommerceImg}
          alt=""
          className="h-full min-h-32 w-full object-cover"
        />
      </div>
      <div className="flex flex-col justify-center gap-3 p-5 md:col-span-3">
        <p className="text-sm font-medium text-ink-muted">Demonstração ilustrativa</p>
        <p className="text-base text-plum-900">Catálogo · produto e uso</p>
        <p className="text-base text-plum-900">Conteúdo · diferencial e oferta</p>
        <p className="text-base text-plum-900">Distribuição · canal e link</p>
      </div>
    </div>
  );
}
