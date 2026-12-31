export const WHATSAPP_NUMBER = '5521988551085';
export const WHATSAPP_DISPLAY = '(21) 98855-1085';

export type PageRoute =
  | 'home'
  | 'solucoes'
  | 'como-trabalhamos'
  | 'radar'
  | 'laboratorio'
  | 'imobiliarias'
  | 'ecommerce'
  | 'servicos'
  | 'sobre'
  | 'contato';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  focusKeyword: string;
  breadcrumbName: string;
  serviceType?: string;
}

export const ROUTE_SEO: Record<PageRoute, RouteSeoMeta> = {
  home: {
    path: '/',
    title: 'OPERADigi | Marketing orientado pela experiência do cliente e por dados',
    description:
      'Assumimos a operação de marketing digital da sua empresa conectando comunicação, relacionamento e dados para fortalecer reputação, experiência e valor do cliente.',
    focusKeyword: 'Marketing digital terceirizado',
    breadcrumbName: 'Início',
  },
  'como-trabalhamos': {
    path: '/como-trabalhamos',
    title: 'Como Trabalhamos | Ciclo Escutar, Planejar, Executar e Evoluir | OPERADigi',
    description:
      'Conheça nossa metodologia contínua, as quatro competências de execução, os indicadores acompanhados e nossa infraestrutura interna de apoio.',
    focusKeyword: 'Metodologia de operação de marketing digital',
    breadcrumbName: 'Como trabalhamos',
  },
  solucoes: {
    path: '/solucoes',
    title: 'Soluções e Operações Digitais Terceirizadas | OPERADigi',
    description:
      'Conheça as soluções especializadas da OPERADigi para imobiliárias e e-commerce, pacotes personalizados, modelo comercial e infraestrutura interna.',
    focusKeyword: 'Operação de marketing digital terceirizada',
    breadcrumbName: 'Soluções',
    serviceType: 'Operações Digitais Terceirizadas',
  },
  radar: {
    path: '/radar',
    title: 'Radar OPERADigi | Ideias, Estratégia e Marketing na Prática',
    description:
      'Revista digital da OPERADigi com análises de campanhas, comportamento do consumidor, copywriting, dados e trilhas práticas para empresários.',
    focusKeyword: 'Análises e conteúdo de marketing digital',
    breadcrumbName: 'Radar',
  },
  laboratorio: {
    path: '/laboratorio',
    title: 'Laboratório OPERADigi | Diagnósticos e Ferramentas Práticas',
    description:
      'Ferramentas interativas gratuitas sem cadastro: diagnóstico de maturidade de marketing, simulador de ticket médio, checklist, planejador e analisador de copy.',
    focusKeyword: 'Ferramentas e diagnóstico de marketing digital',
    breadcrumbName: 'Laboratório',
  },
  imobiliarias: {
    path: '/imobiliarias',
    title: 'Marketing Digital para Imobiliárias | OPERADigi',
    description:
      'Terceirize o marketing digital da sua imobiliária. Planejamento, divulgação de imóveis, criativos, copywriting, automação e acompanhamento de resultados.',
    focusKeyword: 'Marketing digital para imobiliárias',
    breadcrumbName: 'Imobiliárias',
    serviceType: 'Marketing Digital para Imobiliárias',
  },
  ecommerce: {
    path: '/ecommerce',
    title: 'Marketing Digital para E-commerce | OPERADigi',
    description:
      'Terceirize a divulgação dos seus produtos, campanhas e conteúdos. A OPERADigi organiza a operação de marketing e acompanha seus indicadores.',
    focusKeyword: 'Marketing digital para e-commerce',
    breadcrumbName: 'E-commerce',
    serviceType: 'Marketing Digital para E-commerce',
  },
  servicos: {
    path: '/servicos',
    title: 'Serviços e Pacotes de Operação Digital | OPERADigi',
    description:
      'Conheça as quatro competências, o modelo de implantação e mensalidade, os limites operacionais e o que a OPERADigi assume pela sua empresa.',
    focusKeyword: 'Operação de marketing digital',
    breadcrumbName: 'Serviços',
    serviceType: 'Gestão de Conteúdo e Operações Digitais',
  },
  sobre: {
    path: '/sobre',
    title: 'Conheça a OPERADigi | Consultoria e Operações Digitais',
    description:
      'A OPERADigi é especializada em assumir operações de marketing digital com processos, equipe, transparência e foco em resultados verificáveis.',
    focusKeyword: 'Marketing digital terceirizado',
    breadcrumbName: 'Sobre',
  },
  contato: {
    path: '/contato',
    title: 'Solicitar Avaliação da Operação Digital | OPERADigi',
    description:
      'Conte o que sua empresa precisa terceirizar no marketing digital. Avaliamos sua necessidade e apresentamos uma proposta com escopo personalizado.',
    focusKeyword: 'Avaliação de operação de marketing digital',
    breadcrumbName: 'Contato',
  },
};

export interface PainPoint {
  id: string;
  title: string;
  description: string;
  iconKey: 'clock' | 'calendar' | 'layers' | 'message' | 'link' | 'chart';
}

export const PAIN_POINTS: PainPoint[] = [
  {
    id: 'tempo',
    title: 'Falta de tempo',
    description:
      'Você sabe que precisa divulgar, produzir conteúdo e manter suas redes sociais ativas, mas a rotina da empresa acaba ocupando todo o seu tempo.',
    iconKey: 'clock',
  },
  {
    id: 'consistencia',
    title: 'Marketing sem consistência',
    description:
      'As publicações acontecem sem planejamento. Algumas semanas sua empresa aparece, em outras, fica parada.',
    iconKey: 'calendar',
  },
  {
    id: 'producao',
    title: 'Dificuldade para produzir conteúdo',
    description:
      'Faltam ideias, artes, carrosséis, vídeos, roteiros e textos que realmente conversem com seus clientes.',
    iconKey: 'layers',
  },
  {
    id: 'interacoes',
    title: 'Interações sem continuidade',
    description:
      'As pessoas perguntam, comentam e demonstram interesse, mas nem sempre recebem o direcionamento adequado para continuar o atendimento ou realizar uma compra.',
    iconKey: 'message',
  },
  {
    id: 'rastreamento',
    title: 'Divulgação sem rastreamento',
    description:
      'Você publica, compartilha ofertas e divulga produtos, mas não sabe exatamente quais conteúdos geram acessos.',
    iconKey: 'link',
  },
  {
    id: 'resultados',
    title: 'Falta de clareza sobre os resultados',
    description:
      'Você recebe números e relatórios, mas ainda não consegue identificar o que funciona e o que precisa ser melhorado.',
    iconKey: 'chart',
  },
];

export const SOLUTION_HIGHLIGHTS: string[] = [
  'Estratégia comercial',
  'Planejamento de conteúdo',
  'Criativos e produção audiovisual',
  'Copywriting de vendas',
  'Gestão de publicações',
  'Distribuição digital',
  'Automação de interações',
  'Links comerciais',
  'Dashboards e benchmarking',
];

export const BUYER_PAINS_THREE = [
  {
    id: 'relacionamento',
    label: 'Relacionamento e continuidade',
    quote:
      '“Tenho pessoas interessadas, mas não consigo manter um relacionamento consistente.”',
    detail:
      'As interações chegam sem fluxo organizado e a comunicação não acompanha o tempo de decisão do cliente.',
  },
  {
    id: 'reputacao',
    label: 'Comunicação e reputação',
    quote:
      '“Minha comunicação não transmite tudo o que oferecemos — e não aproveitamos comentários e avaliações.”',
    detail:
      'Dúvidas repetidas e sinais da experiência real dos consumidores ficam perdidos no atendimento do dia a dia.',
  },
  {
    id: 'valor',
    label: 'Experiência e valor do cliente',
    quote:
      '“Meus clientes compram, mas não sei se o marketing melhora a experiência ou aumenta o valor de cada cliente.”',
    detail:
      'Falta conectar o que é publicado à recorrência, ao ticket médio e à qualidade real da jornada.',
  },
];

export const METHODOLOGY_CYCLE = [
  {
    step: '01',
    title: 'Escutamos',
    description:
      'Comentários, avaliações, dúvidas, reclamações e comportamento real dos consumidores.',
    colorHex: '#211735',
  },
  {
    step: '02',
    title: 'Planejamos',
    description:
      'Estratégia, personas, conteúdo e comunicação comercial alinhados às prioridades do negócio.',
    colorHex: '#8B5CF6',
  },
  {
    step: '03',
    title: 'Executamos',
    description:
      'Publicações, campanhas, relacionamento e encaminhamentos organizados com cadência semanal.',
    colorHex: '#F1BE3B',
  },
  {
    step: '04',
    title: 'Evoluímos',
    description:
      'Reputação, experiência, indicadores e valor por cliente guiando o próximo ciclo.',
    colorHex: '#211735',
  },
];

export const OUTCOME_DIMENSIONS = [
  {
    title: 'Experiência',
    summary: 'Satisfação, respostas e qualidade das interações.',
    metrics: 'CSAT · NPS · Tempo de resposta',
  },
  {
    title: 'Reputação',
    summary: 'Avaliações, percepção e confiança construída.',
    metrics: 'Nota média · Avaliações · Taxa de resposta',
  },
  {
    title: 'Valor do cliente',
    summary: 'Ticket médio, recorrência e receita por cliente.',
    metrics: 'Ticket médio · Recompra · LTV estimado',
  },
];

export const MEASUREMENT_FRAMEWORK = [
  {
    dimension: 'Experiência',
    indicators: 'CSAT, NPS, tempo de resposta e satisfação',
  },
  {
    dimension: 'Reputação',
    indicators: 'Nota média, avaliações, volume e taxa de respostas',
  },
  {
    dimension: 'Marketing',
    indicators: 'Alcance, engajamento, cliques e CTR',
  },
  {
    dimension: 'Aquisição',
    indicators: 'Leads, origem e conversão (ex.: contato → visita → proposta)',
  },
  {
    dimension: 'Relacionamento',
    indicators: 'Frequência, recompra e retenção',
  },
  {
    dimension: 'Valor',
    indicators: 'Ticket médio por pedido, receita por cliente e LTV',
  },
];

export interface ServiceArea {
  index: string;
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  items: string[];
  deliverables: string;
  accentHex: string;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    index: '01',
    id: 'inteligencia',
    title: 'Inteligência e estratégia comercial',
    shortTitle: 'Inteligência & Estratégia',
    summary: 'Antes de produzir conteúdos, precisamos entender o negócio.',
    items: [
      'Diagnóstico digital e comercial',
      'Pesquisa de mercado',
      'Análise de concorrentes',
      'Construção de personas',
      'Identificação das necessidades do público',
      'Estudo de jornada de compra',
      'Inteligência de produtos e ofertas',
      'Posicionamento comercial',
      'Benchmarking',
    ],
    deliverables: 'Diagnóstico, personas, pesquisa, posicionamento e plano de ação.',
    accentHex: '#211735',
  },
  {
    index: '02',
    id: 'criacao',
    title: 'Planejamento, marketing e criação',
    shortTitle: 'Planejamento & Criação',
    summary: 'Transformamos a estratégia em comunicação comercial.',
    items: [
      'Planejamento semanal de postagens',
      'Calendário editorial',
      'Criação de artes e carrosséis',
      'Stories e criativos promocionais',
      'Roteiros de Reels',
      'Produção e edição de vídeos, conforme escopo',
      'Copywriting e textos de vendas',
      'Otimização de anúncios',
      'Descrições de produtos e serviços',
    ],
    deliverables: 'Calendários, artes, criativos, roteiros, legendas, textos e campanhas.',
    accentHex: '#8B5CF6',
  },
  {
    index: '03',
    id: 'distribuicao',
    title: 'Publicação, distribuição e conversão',
    shortTitle: 'Distribuição & Conversão',
    summary: 'Organizamos o caminho entre o conteúdo e a oportunidade comercial.',
    items: [
      'Gestão de publicações',
      'Agendamento, quando disponível',
      'Distribuição multicanal',
      'Organização de campanhas',
      'Criação de links comerciais e rastreáveis',
      'Direcionamento para WhatsApp',
      'Encaminhamento para páginas de venda',
      'Automação de comentários e Direct (conforme homologação)',
      'Fluxos de interação',
    ],
    deliverables: 'Publicações, links, campanhas, fluxos de interação e registros de execução.',
    accentHex: '#F1BE3B',
  },
  {
    index: '04',
    id: 'analise',
    title: 'Dados, benchmarking e otimização',
    shortTitle: 'Dados & Benchmarking',
    summary: 'Não basta publicar. Precisamos entender o que aconteceu.',
    items: [
      'Dashboards de acompanhamento',
      'Análise de engajamento e cliques',
      'Desempenho por publicação',
      'Comparação por canal',
      'Análise de conversão',
      'Acompanhamento de vendas',
      'Análise de comissões e custos disponíveis',
      'Benchmarking de mercado',
      'Relatórios e recomendações de otimização',
    ],
    deliverables: 'Painéis, relatórios analíticos, benchmarks e planos de ação.',
    accentHex: '#211735',
  },
];

export const REAL_ESTATE_PAINS: string[] = [
  'Tenho muitos imóveis, mas não consigo divulgar todos.',
  'Minha imobiliária publica sem planejamento.',
  'Não tenho equipe para criar artes e vídeos.',
  'Preciso cobrar constantemente as publicações.',
  'Não sei quais imóveis despertam mais interesse.',
  'As pessoas perguntam, mas falta organização no encaminhamento.',
  'Não sei quais canais geram mais acessos.',
  'Não consigo medir adequadamente a movimentação das divulgações.',
];

export const REAL_ESTATE_SERVICES: string[] = [
  'Diagnóstico do marketing imobiliário',
  'Estudo de mercado, concorrentes e regiões',
  'Definição de personas: compradores, locatários e investidores',
  'Organização dos imóveis para divulgação',
  'Planejamento editorial semanal',
  'Copywriting para imóveis',
  'Criação de carrosséis e peças comerciais',
  'Roteiros para vídeos e Reels',
  'Edição de materiais audiovisuais, conforme escopo',
  'Gestão de publicações',
  'Divulgação em canais contratados',
  'Links para fichas de imóveis e WhatsApp',
  'Automação de interações, conforme homologação',
  'Rastreamento de acessos',
  'Dashboards, relatórios e benchmarking',
];

export const ECOMMERCE_PAINS: string[] = [
  'Não consigo divulgar meus produtos com frequência.',
  'Não tenho tempo para produzir conteúdo.',
  'Não sei quais produtos priorizar.',
  'Meus anúncios não apresentam bem os benefícios.',
  'Tenho dificuldade para criar vídeos e criativos.',
  'Não consigo manter uma rotina de campanhas.',
  'Não sei quais publicações geram mais cliques.',
  'Tenho dificuldade para acompanhar vendas e comissões.',
];

export const ECOMMERCE_SERVICES: string[] = [
  'Diagnóstico comercial',
  'Pesquisa de mercado e concorrentes',
  'Definição de personas',
  'Inteligência de produtos e ofertas',
  'Garimpo de produtos em marketplaces',
  'Otimização de títulos e descrições',
  'Copywriting comercial',
  'Planejamento semanal',
  'Criação de criativos e carrosséis',
  'Roteiros de vídeos',
  'Gestão de publicações',
  'Distribuição multicanal',
  'Links comerciais rastreáveis',
  'Automação de interações, conforme homologação',
  'Dashboards e análise de performance',
];

export interface WeeklyDay {
  day: string;
  focus: string;
  description: string;
  clientTouchpoint: string;
  outputs: string[];
}

export const WEEKLY_ROUTINE: WeeklyDay[] = [
  {
    day: 'Segunda-feira',
    focus: 'Planejamento das pautas e seleção dos imóveis ou produtos prioritários',
    description:
      'Revisão da carteira ou catálogo, priorização comercial da semana e alinhamento do plano editorial.',
    clientTouchpoint: 'Aprovação rápida das prioridades da semana.',
    outputs: ['Pauta semanal estruturada', 'Seleção de itens foco'],
  },
  {
    day: 'Terça-feira',
    focus: 'Criação de carrosséis e copy comercial',
    description:
      'Produção das peças visuais e legendas orientadas às objeções reais de compra, locação ou pedido.',
    clientTouchpoint: 'Sem intervenção necessária durante a criação.',
    outputs: ['Artes e carrosséis', 'Copywriting e chamadas'],
  },
  {
    day: 'Quarta-feira',
    focus: 'Preparação de roteiros para vídeos e materiais',
    description:
      'Roteiros curtos para Reels, revisão de peças, parametrização de links comerciais e checagem de fluxos.',
    clientTouchpoint: 'Validação dos conteúdos e envio de gravações (quando aplicável).',
    outputs: ['Roteiros de Reels', 'Links rastreáveis'],
  },
  {
    day: 'Quinta-feira',
    focus: 'Publicações, distribuição e acompanhamento das interações',
    description:
      'Entrada no ar nos canais contratados e conferência dos destinos para WhatsApp ou páginas comerciais.',
    clientTouchpoint: 'Atendimento comercial dos interessados encaminhados.',
    outputs: ['Publicações organizadas', 'Fluxos verificados'],
  },
  {
    day: 'Sexta-feira',
    focus: 'Análise dos indicadores e recomendações para a próxima semana',
    description:
      'Leitura de cliques, engajamento e desempenho por formato, orientando ajustes do ciclo seguinte.',
    clientTouchpoint: 'Resumo executivo com próximos passos.',
    outputs: ['Leitura semanal', 'Recomendações de ajuste'],
  },
];

export const TEN_STEP_FLOW: { step: string; title: string; detail: string }[] = [
  { step: '01', title: 'Estudo do público', detail: 'Dores, objeções e perfil comprador.' },
  { step: '02', title: 'Estratégia', detail: 'Prioridades de imóveis, ofertas e canais.' },
  { step: '03', title: 'Planejamento', detail: 'Calendário semanal com metas claras.' },
  { step: '04', title: 'Copy e criativos', detail: 'Artes, carrosséis, roteiros e textos.' },
  { step: '05', title: 'Publicação', detail: 'Execução organizada nos canais.' },
  { step: '06', title: 'Distribuição', detail: 'Alcance e circulação das campanhas.' },
  { step: '07', title: 'Interação', detail: 'Comentário para Direct (homologado).' },
  { step: '08', title: 'Link comercial', detail: 'Destino parametrizado por oferta.' },
  { step: '09', title: 'Registro de cliques', detail: 'Rastreamento por origem e formato.' },
  { step: '10', title: 'Análise', detail: 'Leitura, benchmarking e ajustes.' },
];

export interface DetailedPackage {
  name: string;
  tagline: string;
  profile: string;
  painSolved: string;
  activities: string[];
  deliverables: string;
  frequency: string;
  channels: string;
  limits: string;
  clientDependencies: string;
  metrics: string;
  expansion: string;
}

export const REAL_ESTATE_PACKAGES: DetailedPackage[] = [
  {
    name: 'Vitrine Imobiliária',
    tagline: 'Foco na organização, planejamento e criação de conteúdo para divulgação dos imóveis.',
    profile: 'Imobiliárias e corretores estruturados que precisam sair da comunicação irregular.',
    painSolved: 'Falta de rotina, ausência de planejamento e peças sem padrão comercial.',
    activities: [
      'Diagnóstico inicial e organização dos imóveis foco',
      'Planejamento editorial semanal e copywriting imobiliário',
      'Criação de carrosséis e peças comerciais para feed e Stories',
      'Links organizados para fichas dos imóveis e WhatsApp',
    ],
    deliverables: 'Calendário semanal, artes, carrosséis, legendas e links por imóvel.',
    frequency: 'Ciclo semanal definido em proposta conforme carteira ativa.',
    channels: 'Instagram (feed e Stories) e direcionamento para WhatsApp.',
    limits: 'Não inclui gestão de mídia paga nem automações de API não homologadas.',
    clientDependencies: 'Envio de fotos/informações atualizadas dos imóveis e aprovação no prazo.',
    metrics: 'Regularidade de entrega, alcance, interações e cliques nos links.',
    expansion: 'Evolução para roteiros em vídeo, edição e distribuição multicanal.',
  },
  {
    name: 'Imóveis em Movimento',
    tagline: 'Foco em produção recorrente, gestão de publicações e distribuição multicanal.',
    profile: 'Operações que desejam ganhar presença com vídeos curtos e cadência constante.',
    painSolved: 'Falta de braços para produzir roteiros, publicar e manter canais ativos.',
    activities: [
      'Tudo da frente Vitrine Imobiliária',
      'Roteiros objetivos para Reels e tours guiados',
      'Edição audiovisual dentro do escopo contratado',
      'Gestão de publicações e distribuição multicanal',
    ],
    deliverables: 'Calendário, criativos, roteiros, edição contratada e grade publicada.',
    frequency: 'Execução semanal recorrente alinhada à disponibilidade de captação.',
    channels: 'Instagram, canais contratados e links comerciais por empreendimento.',
    limits: 'Gravação presencial, captação aérea e mídia paga somente como adicional.',
    clientDependencies: 'Gravações orientadas pelo roteiro e validação rápida das peças.',
    metrics: 'Cliques por imóvel, retenção informada pela plataforma e desempenho por formato.',
    expansion: 'Automação de Direct homologada e dashboards avançados de benchmarking.',
  },
  {
    name: 'Operação Imobiliária Integrada',
    tagline: 'Terceirização completa: planejamento, produção, distribuição, automações homologadas e análise.',
    profile: 'Diretores e gestores que querem delegar a operação digital com rastreamento e dados.',
    painSolved: 'Ausência de equipe dedicada, perda de contatos em comentários e falta de visibilidade.',
    activities: [
      'Diagnóstico, personas, estudo de concorrentes e regiões',
      'Planejamento, criativos, copy, roteiros e edição contratada',
      'Gestão de publicações e fluxos de comentário/Direct conforme homologação',
      'Rastreamento de acessos, relatórios e benchmarking mensal',
    ],
    deliverables: 'Operação completa documentada, links rastreáveis, painéis e plano mensal.',
    frequency: 'Rotina semanal estruturada com fechamento analítico mensal.',
    channels: 'Canais sociais contratados, WhatsApp e páginas de ficha de imóvel.',
    limits: 'Integrações com CRM e mídia paga dependem de contratação adicional e homologação.',
    clientDependencies: 'Acessos oficiais homologados, disponibilidade dos corretores e feedback comercial.',
    metrics: 'Cliques rastreados, engajamento por formato, comparativo de canais e oportunidades informadas.',
    expansion: 'Landing pages de lançamentos, campanhas sazonais e gestão de mídia paga.',
  },
];

export const ECOMMERCE_PACKAGES: DetailedPackage[] = [
  {
    name: 'Catálogo & Ofertas',
    tagline: 'Pesquisa, seleção, análise e organização comercial dos produtos.',
    profile: 'Lojas virtuais e vendedores com catálogo amplo precisando priorizar ofertas.',
    painSolved: 'Dificuldade para escolher o que divulgar e apresentar benefícios com clareza.',
    activities: [
      'Diagnóstico comercial e análise de ofertas prioritárias',
      'Garimpo de produtos em marketplaces (quando aplicável)',
      'Otimização de títulos, descrições e copywriting comercial',
      'Organização de links comerciais rastreáveis',
    ],
    deliverables: 'Lista priorizada de produtos, textos de venda e estrutura de links.',
    frequency: 'Ciclos quinzenais ou mensais conforme giro do catálogo.',
    channels: 'Página da loja, marketplaces e vitrines digitais contratadas.',
    limits: 'Não garante estoque, preço competitivo nem atualização automática sem API homologada.',
    clientDependencies: 'Confirmação de disponibilidade, preços, margens e páginas ativas.',
    metrics: 'Cliques por produto/oferta e organização das campanhas ativas.',
    expansion: 'Produção semanal de criativos, Stories e roteiros comerciais.',
  },
  {
    name: 'Conteúdo & Distribuição',
    tagline: 'Planejamento semanal, criativos, copy, roteiros, publicação e distribuição.',
    profile: 'Pequenos e médios varejistas que precisam manter o catálogo circulando toda semana.',
    painSolved: 'Falta de tempo para produzir peças, manter consistência e distribuir ofertas.',
    activities: [
      'Planejamento semanal orientado a campanhas e ofertas',
      'Criação de criativos estáticos, carrosséis e Stories',
      'Roteiros de vídeos curtos e copy de vendas',
      'Gestão de publicações e distribuição multicanal',
    ],
    deliverables: 'Calendário, criativos, legendas, roteiros e registros de publicação.',
    frequency: 'Execução semanal contínua definida em contrato.',
    channels: 'Instagram e canais complementares previstos no escopo.',
    limits: 'Produção fotográfica física e tráfego pago não estão incluídos por padrão.',
    clientDependencies: 'Banco de fotos/vídeos dos produtos e aprovação no prazo combinado.',
    metrics: 'Engajamento por formato, cliques nos links comerciais e consistência da grade.',
    expansion: 'Consolidação de vendas/comissões e fluxos automatizados homologados.',
  },
  {
    name: 'Afiliados & Performance',
    tagline: 'Operação integrada com links rastreáveis, análise de vendas/comissões disponíveis e benchmarking.',
    profile: 'Lojas e operadores de afiliados focados em acompanhar o caminho até a compra.',
    painSolved: 'Dados espalhados e falta de clareza sobre quais conteúdos geram cliques e receita.',
    activities: [
      'Inteligência de ofertas, personas e benchmarking de nicho',
      'Produção recorrente de criativos, copy e links rastreáveis',
      'Automação de comentários e Direct conforme homologação',
      'Consolidação de vendas e comissões disponíveis por registro ou importação',
    ],
    deliverables: 'Operação ponta a ponta, links parametrizados, dashboards e recomendações.',
    frequency: 'Rotina semanal com acompanhamento consolidado mensal.',
    channels: 'Redes sociais contratadas, páginas de produto e marketplaces.',
    limits: 'Integração automática de vendas depende de API oficial e homologação.',
    clientDependencies: 'Relatórios/acessos comerciais para consolidação e aprovação de ofertas.',
    metrics: 'Cliques por canal/produto, receita e comissões disponíveis e comparativo histórico.',
    expansion: 'Landing pages de campanha, mídia paga e novos canais comerciais.',
  },
];

export const COMMERCIAL_MODEL = [
  {
    title: 'Implantação',
    description:
      'Diagnóstico inicial, configuração, definição de estratégia, organização de acessos e preparação da operação antes do início do ciclo recorrente.',
  },
  {
    title: 'Mensalidade',
    description:
      'Planejamento, produção, publicação, acompanhamento e otimização contínua conforme o escopo, canais e frequência contratados.',
  },
  {
    title: 'Serviços adicionais',
    description:
      'Produção audiovisual especial, campanhas extras, novos canais, gestão de mídia paga, landing pages e integrações com CRM — somente quando contratados e com capacidade técnica confirmada.',
  },
];

export const BENCHMARK_STEPS = [
  'Diagnóstico inicial do cliente',
  'Identificação de métricas relevantes',
  'Comparação com referências externas',
  'Comparação com concorrentes',
  'Comparação com o histórico próprio',
  'Identificação de gargalos',
  'Recomendações e plano de ação',
];

export const BENCHMARK_SOURCES = [
  {
    name: 'Socialinsider',
    scope: 'Engajamento por formato no Instagram',
    note: 'Utilizada exclusivamente quando a amostra, o período e a definição exata da métrica estão explicitados. Não tratada como meta garantida.',
  },
  {
    name: 'Leadster',
    scope: 'Conversão de visitantes em leads no segmento imobiliário',
    note: 'Referência contextual para avaliar formulários e canais de captura sem misturar denominadores distintos.',
  },
  {
    name: 'NuvemCommerce',
    scope: 'Conversão de e-commerce e desafios dos lojistas brasileiros',
    note: 'Apoia a leitura de gargalos de operação, experiência de compra e prioridades de conteúdo no varejo digital.',
  },
];

export const VERACITY_MATRIX = {
  hub: {
    title: 'Estrutura demonstrada no Cantinhos Hub',
    subtitle: 'Infraestrutura interna de suporte — não comercializada como SaaS',
    items: [
      'Cadastro e organização de produtos',
      'Dados de marketplaces',
      'Links rastreáveis',
      'Organização de postagens',
      'Registro de cliques',
      'Dashboards internos',
      'Dados financeiros e comissões por registro ou importação',
    ],
  },
  team: {
    title: 'Serviços profissionais prestados pela equipe',
    subtitle: 'Execução consultiva contratada sob escopo definido',
    items: [
      'Pesquisa de mercado',
      'Personas e objeções',
      'Planejamento editorial',
      'Copywriting comercial',
      'Criativos e carrosséis',
      'Roteiros de vídeo',
      'Edição de conteúdos conforme escopo',
      'Benchmarking',
      'Análise e recomendações',
    ],
  },
  homologation: {
    title: 'Capacidades condicionadas a homologação',
    subtitle: 'Incluídas somente após validação técnica das plataformas',
    items: [
      'Publicação automática em todos os canais',
      'Atualização automática de preços e estoques',
      'Automação de respostas em comentários',
      'Automação de Direct e envio de links',
      'Integração automática de vendas e comissões',
      'Acesso individual a dashboards externos',
      'Integração com CRM imobiliário',
    ],
  },
};

export interface HubScreen {
  id: string;
  title: string;
  benefit: string;
  description: string;
  note: string;
}

export const HUB_SCREENS: HubScreen[] = [
  {
    id: 'catalogo',
    title: 'Garimpo & Catálogo',
    benefit: 'Produtos e ofertas organizados',
    description:
      'Centralizamos os itens prioritários — imóveis ou produtos — com categoria, link de destino e etapa de divulgação.',
    note: 'Dados ilustrativos da infraestrutura interna utilizada pela equipe.',
  },
  {
    id: 'estudio',
    title: 'Estúdio & Postagens',
    benefit: 'Conteúdos e publicações acompanhados',
    description:
      'Controle do histórico de artes, roteiros, aprovações e datas previstas sem depender de mensagens dispersas.',
    note: 'Visão demonstrativa do controle operacional de pautas e entregas.',
  },
  {
    id: 'engajamento',
    title: 'Engajamento & Cliques',
    benefit: 'Interações e acessos monitorados',
    description:
      'Cada link comercial publicado registra acessos por origem, ajudando a identificar os conteúdos que mais movimentam interesse.',
    note: 'Exemplo ilustrativo de monitoramento por publicação e canal.',
  },
  {
    id: 'financeiro',
    title: 'Financeiro',
    benefit: 'Vendas e comissões consolidadas',
    description:
      'Consolidação financeira da operação de afiliados e vendas por registro ou importação quando os dados estão disponíveis.',
    note: 'Valores fictícios apenas para demonstração da estrutura do painel.',
  },
  {
    id: 'graficos',
    title: 'Gráficos',
    benefit: 'Indicadores e desempenho visualizados',
    description:
      'Comparação visual entre períodos e formatos para apoiar decisões de pauta com transparência.',
    note: 'Curvas ilustrativas para explicar como comparamos ciclos.',
  },
  {
    id: 'visao',
    title: 'Visão Geral',
    benefit: 'Resumo da operação',
    description:
      'Leitura executiva reunindo entregas realizadas, links ativos, cliques registrados e recomendações do próximo ciclo.',
    note: 'Resumo demonstrativo sem dados pessoais ou de clientes reais.',
  },
];

export const DIFFICULTY_OPTIONS: string[] = [
  'Não tenho tempo para cuidar do marketing.',
  'Preciso produzir conteúdo e criativos.',
  'Preciso organizar minhas publicações.',
  'Quero melhorar minha comunicação comercial.',
  'Preciso automatizar comentários e Direct.',
  'Quero organizar links e campanhas.',
  'Preciso acompanhar indicadores e resultados.',
  'Quero terceirizar a operação completa.',
];

export interface KnowledgeArticle {
  id: string;
  title: string;
  summary: string;
  targetRoute: PageRoute;
  targetLabel: string;
  content: string[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'quanto-custa-terceirizar',
    title: 'Quanto custa terceirizar o marketing de uma empresa?',
    summary: 'Entenda quais fatores definem o investimento em vez de buscar tabelas fixas que ignoram o escopo.',
    targetRoute: 'servicos',
    targetLabel: 'Ver modelo de serviços e pacotes',
    content: [
      'O investimento de uma operação digital terceirizada depende da complexidade do negócio, da frequência semanal, dos canais contratados, da necessidade de edição audiovisual e de integrações homologadas.',
      'Na OPERADigi, separamos implantação (diagnóstico, estratégia e organização) da mensalidade recorrente. Por isso, não publicamos preços fixos antes de entender o que sua empresa realmente precisa delegar.',
    ],
  },
  {
    id: 'o-que-faz-marketing-terceirizado',
    title: 'O que uma empresa de marketing terceirizado faz?',
    summary: 'A diferença entre comprar posts avulsos e delegar uma operação com processo, criação e análise.',
    targetRoute: 'sobre',
    targetLabel: 'Conhecer a OPERADigi',
    content: [
      'Uma operação terceirizada vai além de publicar artes. Ela começa estudando público, concorrentes e ofertas, organiza um calendário semanal, produz criativos e copy de vendas, estrutura links rastreáveis e acompanha os indicadores.',
      'O objetivo é assumir a rotina que hoje consome tempo interno, deixando responsabilidades claras e entregas verificáveis.',
    ],
  },
  {
    id: 'organizar-marketing-imobiliaria',
    title: 'Como organizar o marketing de uma imobiliária?',
    summary: 'Passo a passo prático para sair das postagens improvisadas e dar ritmo à carteira.',
    targetRoute: 'imobiliarias',
    targetLabel: 'Conhecer solução para imobiliárias',
    content: [
      'Comece classificando a carteira por prioridade comercial (lançamentos, exclusividades e imóveis com maior giro), defina personas distintas para compra, locação e investimento e estabeleça uma grade semanal sustentável.',
      'Complemente com links individuais para cada ficha de imóvel ou WhatsApp do corretor, permitindo identificar quais regiões e formatos despertam mais cliques.',
    ],
  },
  {
    id: 'divulgar-imoveis-redes-sociais',
    title: 'Como divulgar imóveis nas redes sociais?',
    summary: 'Estruture carrosséis e roteiros curtos que respondem dúvidas práticas do comprador.',
    targetRoute: 'imobiliarias',
    targetLabel: 'Ver pacotes imobiliários',
    content: [
      'Evite legendas que listam apenas metragem e preço. Destaque iluminação, circulação, perfil do bairro e objeções comuns antes da visita.',
      'Alterne carrosséis educativos, tours objetivos de até 45 segundos e chamadas claras com palavra-chave ou link rastreável para encaminhar o interessado ao atendimento.',
    ],
  },
  {
    id: 'rotina-conteudo-ecommerce',
    title: 'Como criar uma rotina de conteúdo para e-commerce?',
    summary: 'Como priorizar produtos do catálogo, escrever copy de benefícios e medir cliques.',
    targetRoute: 'ecommerce',
    targetLabel: 'Conhecer solução para e-commerce',
    content: [
      'Lojas com muitos itens travam ao tentar divulgar tudo ao mesmo tempo. Selecione produtos prioritários por ciclo, organize ofertas com copy orientada a benefício e distribua em formatos complementares.',
      'Use links comerciais rastreáveis por produto e formato para distinguir o que gera apenas visualização do que realmente leva acessos à página de venda.',
    ],
  },
  {
    id: 'automatizar-links-instagram',
    title: 'Como automatizar o envio de links pelo Instagram?',
    summary: 'Entenda o fluxo comentário → Direct e o papel da homologação técnica oficial.',
    targetRoute: 'servicos',
    targetLabel: 'Entender limites e homologações',
    content: [
      'O fluxo usa uma palavra-chave nos comentários para disparar uma mensagem organizada no Direct contendo o resumo e o link rastreável da oferta ou do imóvel.',
      'A ativação depende sempre das APIs oficiais e integrações efetivamente homologadas na conta do cliente, avaliadas antes de entrar no contrato.',
    ],
  },
  {
    id: 'medir-resultado-operacao-digital',
    title: 'Como medir o resultado de uma operação digital?',
    summary: 'Por que números isolados enganam e como combinar histórico próprio com benchmarking.',
    targetRoute: 'servicos',
    targetLabel: 'Ver como analisamos dados',
    content: [
      'Curtidas isoladas não explicam desempenho comercial. Acompanhe cliques por publicação, acessos por canal, respostas geradas e vendas ou comissões quando houver dado disponível.',
      'Compare sempre métricas com a mesma definição e período, cruzando seu histórico próprio com referências externas que tragam fonte clara.',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const REAL_ESTATE_FAQ: FaqItem[] = [
  {
    question: 'A OPERADigi substitui os corretores ou o atendimento comercial?',
    answer:
      'Não. Os corretores conduzem visitas, negociações e fechamentos. Nós assumimos a organização da divulgação, criação de conteúdos, roteiros, distribuição e encaminhamento até o contato.',
  },
  {
    question: 'Como funciona a captação de fotos e vídeos dos imóveis?',
    answer:
      'Trabalhamos com o material enviado pela imobiliária e entregamos roteiros objetivos e orientações práticas para facilitar a gravação pela equipe. A edição entra conforme o escopo contratado.',
  },
  {
    question: 'Vocês garantem vendas ou quantidade fixa de leads?',
    answer:
      'Não. Resultados comerciais dependem também de preço de mercado, carteira, região e atendimento interno. Nosso compromisso é executar uma operação organizada, rastreável e orientada por dados.',
  },
  {
    question: 'Por que os valores dos pacotes não estão no site?',
    answer:
      'Cada imobiliária possui volume de imóveis, canais e necessidades audiovisuais diferentes. Avaliamos o cenário primeiro para enviar proposta com implantação, mensalidade e responsabilidades claras.',
  },
];

export const ECOMMERCE_FAQ: FaqItem[] = [
  {
    question: 'O Cantinhos Hub é vendido como assinatura de software?',
    answer:
      'Não. O Cantinhos Hub é nossa infraestrutura interna de apoio à operação. O cliente contrata consultoria e execução profissional, não uma licença para operar sozinho.',
  },
  {
    question: 'Automação de comentários e Direct funciona em qualquer conta?',
    answer:
      'Depende das integrações efetivamente homologadas e das políticas das plataformas. Validamos essa condição técnica antes de incluir a automação no escopo contratado.',
  },
  {
    question: 'Vocês trabalham com lojas próprias e operações de afiliados?',
    answer:
      'Sim. Organizamos divulgação e links rastreáveis tanto para catálogos próprios quanto para ofertas de marketplaces e afiliados, consolidando vendas e comissões quando disponíveis.',
  },
];

export const SERVICES_FAQ: FaqItem[] = [
  {
    question: 'Qual a diferença entre implantação e mensalidade?',
    answer:
      'A implantação cobre diagnóstico, estratégia, organização de acessos e preparação da operação. A mensalidade cobre a rotina contínua de planejamento, produção, publicação e acompanhamento conforme contrato.',
  },
  {
    question: 'O que entra como serviço adicional?',
    answer:
      'Produção audiovisual especial, campanhas adicionais, novos canais, gestão de mídia paga, landing pages e integrações com CRM — sempre mediante confirmação técnica.',
  },
  {
    question: 'Como funciona o consentimento de dados no formulário?',
    answer:
      'Solicitamos apenas informações essenciais para entender a operação e retornar contato, com consentimento expresso adequado à LGPD.',
  },
];
