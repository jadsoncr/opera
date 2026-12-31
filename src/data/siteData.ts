export const WHATSAPP_NUMBER = '5521988551085';
export const WHATSAPP_DISPLAY = '(21) 98855-1085';
export const SITE_ORIGIN = 'https://operadigi.com.br';
export const CONTACT_EMAIL = 'contato@operadigi.com.br';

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
    title: 'Operações de Marketing Digital | OPERADigi',
    description:
      'Você cuida do negócio. Nós organizamos e executamos sua operação de marketing digital. Sua operação de marketing, gerenciada com inteligência.',
    focusKeyword: 'Operações de marketing digital',
    breadcrumbName: 'Início',
  },
  'como-trabalhamos': {
    path: '/como-trabalhamos',
    title: 'Como Funciona Nossa Operação de Marketing | OPERADigi',
    description:
      'Conheça o ciclo Escutamos, Planejamos, Executamos e Evoluímos, as entregas da operação e as responsabilidades de cada lado.',
    focusKeyword: 'Metodologia de operação de marketing digital',
    breadcrumbName: 'Como trabalhamos',
  },
  solucoes: {
    path: '/solucoes',
    title: 'Soluções de Operação de Marketing | OPERADigi',
    description:
      'Sua empresa precisa de marketing organizado, executado e acompanhado. Conheça as frentes, os canais e os pacotes para imobiliárias e e-commerce.',
    focusKeyword: 'Operação de marketing digital terceirizada',
    breadcrumbName: 'Soluções',
    serviceType: 'Operações Digitais Terceirizadas',
  },
  radar: {
    path: '/radar',
    title: 'Radar OPERADigi | Marketing, Experiência e Dados',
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
      'Organize a divulgação da carteira, o conteúdo, os caminhos de contato e o acompanhamento da operação de marketing da sua imobiliária.',
    focusKeyword: 'Marketing digital para imobiliárias',
    breadcrumbName: 'Imobiliárias',
    serviceType: 'Marketing Digital para Imobiliárias',
  },
  ecommerce: {
    path: '/ecommerce',
    title: 'Marketing Digital para E-commerce | OPERADigi',
    description:
      'Organize catálogo, ofertas, conteúdo, distribuição e acompanhamento da operação de marketing da sua loja virtual ou operação de afiliados.',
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
    title: 'Sobre a OPERADigi | Operações de Marketing Digital',
    description:
      'A OPERADigi é especializada em assumir operações de marketing digital com processos, responsabilidade, transparência e acompanhamento.',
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
      '“Não tenho tempo para cuidar do marketing.” A rotina da empresa ocupa o dia e a divulgação fica para depois.',
    iconKey: 'clock',
  },
  {
    id: 'consistencia',
    title: 'Marketing sem consistência',
    description:
      '“Cada semana fazemos uma coisa diferente.” A empresa aparece em algumas semanas e some em outras.',
    iconKey: 'calendar',
  },
  {
    id: 'producao',
    title: 'Dificuldade para produzir conteúdo',
    description:
      '“Preciso produzir conteúdo, mas não consigo manter a frequência.” Faltam artes, textos, roteiros e uma pauta contínua.',
    iconKey: 'layers',
  },
  {
    id: 'interacoes',
    title: 'Canais desorganizados',
    description:
      '“Estamos em várias redes, mas tudo fica desorganizado.” A presença existe, mas a rotina não acompanha.',
    iconKey: 'message',
  },
  {
    id: 'rastreamento',
    title: 'Contatos sem origem clara',
    description:
      '“Recebemos contatos, mas não sabemos de onde vêm.” A divulgação acontece sem um caminho acompanhável.',
    iconKey: 'link',
  },
  {
    id: 'resultados',
    title: 'Falta de clareza sobre os resultados',
    description:
      '“Não sei se o marketing está funcionando.” Os números chegam, mas a leitura do que precisa mudar ainda é difícil.',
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
    id: 'continuidade',
    title: 'Falta de continuidade',
    label: 'Falta de continuidade',
    detail:
      'O marketing acontece, mas depende de iniciativas isoladas e não mantém uma rotina consistente.',
  },
  {
    id: 'direcao',
    title: 'Falta de direção',
    label: 'Falta de direção',
    detail:
      'Existem publicações e campanhas, mas nem sempre há clareza sobre prioridades, público e mensagem.',
  },
  {
    id: 'acompanhamento',
    title: 'Falta de acompanhamento',
    label: 'Falta de acompanhamento',
    detail:
      'A empresa investe tempo e recursos, mas encontra dificuldade para interpretar os resultados e decidir o que fazer a seguir.',
  },
];

export const METHODOLOGY_CYCLE = [
  {
    step: '01',
    title: 'Escutamos',
    description:
      'Diagnóstico do negócio, mercado, concorrência, consumidor, comunicação, canais e informações disponíveis.',
    colorHex: '#211735',
  },
  {
    step: '02',
    title: 'Planejamos',
    description:
      'Prioridades, objetivos, públicos, posicionamento, mensagens, campanhas, canais e calendário.',
    colorHex: '#8B5CF6',
  },
  {
    step: '03',
    title: 'Executamos',
    description:
      'Criação, produção, organização, publicação, distribuição e atividades recorrentes previstas no contrato.',
    colorHex: '#F1BE3B',
  },
  {
    step: '04',
    title: 'Evoluímos',
    description:
      'Mensuração, interpretação dos dados, identificação de oportunidades e recomendações para o próximo ciclo.',
    colorHex: '#211735',
  },
];

export const CYCLE_DETAILS = [
  {
    step: '01',
    title: 'Escutamos',
    does:
      'Diagnosticamos o negócio, o mercado, o consumidor, a comunicação atual e os canais, usando materiais da empresa, dúvidas, objeções e registros já existentes.',
    orients:
      'Definimos o que precisa ser compreendido antes de produzir e quais lacunas ainda impedem um plano claro.',
  },
  {
    step: '02',
    title: 'Planejamos',
    does:
      'Organizamos prioridades, públicos, mensagens, canais e calendário a partir do diagnóstico, dos diferenciais reais e do que a empresa pode comunicar.',
    orients:
      'Escolhemos o que entra primeiro, para quem falar e qual mensagem sustenta a execução do ciclo.',
  },
  {
    step: '03',
    title: 'Executamos',
    does:
      'Produzimos, organizamos, publicamos e distribuímos as atividades previstas, com o plano aprovado, materiais e destinos de contato combinados.',
    orients:
      'Confirmamos o que entra neste ciclo e mantemos a rotina de marketing com execução acompanhada.',
  },
  {
    step: '04',
    title: 'Evoluímos',
    does:
      'Lemos os indicadores contratados, cliques, origem dos contatos e, quando existirem, registros comerciais confiáveis.',
    orients:
      'Definimos o que manter, o que ajustar e o que observar no ciclo seguinte, sem confundir volume com resultado comercial.',
  },
];

export const OUTCOME_DIMENSIONS = [
  {
    title: 'Experiência',
    summary: 'Entender necessidades, dúvidas e qualidade das interações.',
    metrics: 'CSAT · NPS · Tempo de resposta, quando houver registro válido',
  },
  {
    title: 'Reputação',
    summary: 'Acompanhar percepção, avaliações, respostas e confiança construída.',
    metrics: 'Nota média · Avaliações · Taxa de resposta, conforme as fontes',
  },
  {
    title: 'Valor do cliente',
    summary:
      'Analisar ticket médio, recorrência e receita por cliente quando os dados disponíveis permitirem.',
    metrics: 'Ticket médio · Recompra · LTV, somente com histórico e identificadores',
  },
];

export const MEASUREMENT_FRAMEWORK = [
  {
    dimension: 'Experiência',
    indicators: 'CSAT, NPS e tempo de resposta, quando houver pesquisa ou registro válido.',
  },
  {
    dimension: 'Reputação',
    indicators: 'Avaliações, nota média, volume e taxa de respostas, conforme as fontes disponíveis.',
  },
  {
    dimension: 'Marketing',
    indicators: 'Alcance, engajamento, cliques e CTR.',
  },
  {
    dimension: 'Aquisição',
    indicators: 'Leads, origem e conversões, quando houver rastreamento adequado.',
  },
  {
    dimension: 'Relacionamento',
    indicators: 'Frequência, recorrência e retenção, conforme histórico de clientes.',
  },
  {
    dimension: 'Valor',
    indicators: 'Ticket médio, receita por cliente e LTV quando houver identificadores e histórico suficientes.',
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
    title: 'Inteligência e planejamento',
    shortTitle: 'Inteligência e planejamento',
    summary: 'Diagnóstico, mercado, consumidor, posicionamento e prioridades.',
    items: [
      'Diagnóstico digital e comercial',
      'Pesquisa de mercado',
      'Análise de concorrentes',
      'Público e personas',
      'Necessidades, dúvidas e objeções',
      'Posicionamento',
      'Organização de prioridades',
      'Planejamento de campanhas',
      'Calendário editorial',
    ],
    deliverables: 'Diagnóstico, direcionamento, prioridades e plano de execução.',
    accentHex: '#211735',
  },
  {
    index: '02',
    id: 'criacao',
    title: 'Criação e produção',
    shortTitle: 'Criação e produção',
    summary: 'Conteúdo, comunicação, criativos, textos e campanhas.',
    items: [
      'Artes e carrosséis',
      'Stories',
      'Legendas e copy',
      'Textos comerciais',
      'Criativos promocionais',
      'Roteiros para Reels',
      'Produção e edição audiovisual conforme escopo',
      'Descrições de produtos e serviços',
      'Materiais para campanhas',
    ],
    deliverables: 'Materiais produzidos e organizados para aprovação e publicação.',
    accentHex: '#8B5CF6',
  },
  {
    index: '03',
    id: 'distribuicao',
    title: 'Distribuição e relacionamento',
    shortTitle: 'Distribuição e relacionamento',
    summary: 'Organização da distribuição, canais, publicação e encaminhamento.',
    items: [
      'Organização de publicações',
      'Agendamento quando homologado',
      'Distribuição multicanal',
      'Links comerciais e rastreáveis',
      'Encaminhamento para WhatsApp, site e loja',
      'Fluxos de interação',
      'Automação de comentários e mensagens quando homologada',
    ],
    deliverables: 'Rotina de distribuição organizada e caminhos de contato acompanháveis.',
    accentHex: '#F1BE3B',
  },
  {
    index: '04',
    id: 'analise',
    title: 'Dados e evolução',
    shortTitle: 'Dados e evolução',
    summary: 'Indicadores, análise e recomendações.',
    items: [
      'Acompanhamento de alcance',
      'Engajamento',
      'Cliques',
      'CTR',
      'Leads, quando registrados',
      'Conversões atribuídas, quando houver rastreamento',
      'Indicadores de receita e vendas disponíveis',
      'Benchmarking',
      'Relatórios e recomendações',
    ],
    deliverables: 'Informação organizada, interpretação e orientação sobre as próximas ações.',
    accentHex: '#211735',
  },
];

export const REAL_ESTATE_PAINS = [
  {
    title: 'Divulgação sem continuidade',
    detail:
      'Os imóveis entram e saem da comunicação sem uma rotina que acompanhe a carteira.',
  },
  {
    title: 'Comunicação que não diferencia os imóveis',
    detail:
      'A divulgação repete a mesma abordagem e deixa de destacar o que torna cada imóvel relevante.',
  },
  {
    title: 'Falta de visibilidade sobre as ações e os contatos gerados',
    detail:
      'A imobiliária investe na divulgação, mas encontra dificuldade para ver o que foi feito e de onde vieram os interessados.',
  },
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

export const ECOMMERCE_PAINS = [
  {
    title: 'Muitos produtos e pouca capacidade de organizar a divulgação',
    detail:
      'O catálogo cresce, mas a operação não consegue decidir o que comunicar primeiro.',
  },
  {
    title: 'Conteúdo sem continuidade',
    detail:
      'A loja publica em alguns momentos e depois perde ritmo, sem uma sequência editorial.',
  },
  {
    title: 'Tráfego sem clareza de conversão',
    detail:
      'Há visitas e cliques, mas falta leitura do que realmente encaminha o consumidor à compra.',
  },
  {
    title: 'Custo de marketing sem compreensão adequada',
    detail:
      'A empresa investe tempo e recursos sem conseguir interpretar o que esse esforço está produzindo.',
  },
  {
    title: 'Dificuldade de acompanhar ofertas, links e resultados',
    detail:
      'Ofertas e links se espalham, e a operação perde a origem do interesse gerado.',
  },
  {
    title: 'Pouco aproveitamento de dúvidas e avaliações dos consumidores',
    detail:
      'Perguntas e avaliações existem, mas raramente voltam para a comunicação e para a próxima decisão.',
  },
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
      'Diagnóstico, organização das informações, acessos, escopo, prioridades, linha de base e planejamento inicial.',
  },
  {
    title: 'Operação mensal',
    description:
      'Execução recorrente do escopo: planejamento, produção, distribuição, acompanhamento, relatórios e recomendações previstos.',
  },
  {
    title: 'Serviços adicionais',
    description:
      'Demandas específicas, audiovisual especial, campanhas extras, integrações, automações e atividades que excedam o escopo contratado.',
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

export const OPERATION_DEMOS = {
  imobiliaria: {
    kicker: 'Exemplo ilustrativo de operação — não representa case ou cliente real.',
    title: 'A imobiliária tem bons imóveis, mas a divulgação não transmite seus diferenciais.',
    routine:
      'Os imóveis são publicados sem uma linha editorial consistente. Cada anúncio usa uma abordagem diferente. Os interessados fazem perguntas repetidas, mas as dúvidas não são aproveitadas para melhorar as próximas comunicações.',
    steps: [
      'Imóvel recebido para divulgação.',
      'Organização das informações.',
      'Definição do público e dos diferenciais.',
      'Peça e copy.',
      'Distribuição.',
      'Indicadores e encaminhamento comercial.',
    ],
    beforeLabel: 'Antes — divulgação genérica',
    before: 'Apartamento de 3 quartos, 90 m². Agende sua visita.',
    afterLabel: 'Depois — comunicação orientada ao comprador',
    after:
      'Precisa de mais espaço para a rotina da família? Conheça este apartamento de 3 quartos, com [diferencial real do imóvel] e localização em [região]. Veja os detalhes e agende sua visita.',
    note: 'Os campos entre colchetes devem ser preenchidos com características reais do imóvel. O exemplo não representa um anúncio ou resultado de cliente.',
    receives:
      'Planejamento da divulgação, peças e textos preparados, organização das publicações, caminhos de contato rastreáveis quando disponíveis e leitura dos indicadores contratados.',
  },
  ecommerce: {
    kicker: 'Exemplo ilustrativo de operação — não representa case ou cliente real.',
    title: 'A loja tem produtos e ofertas, mas não consegue organizar a comunicação em torno deles.',
    routine:
      'Os produtos são divulgados sem uma sequência clara. O conteúdo apresenta preço e características, mas nem sempre explica por que aquele produto interessa ao consumidor. A empresa também não consegue identificar facilmente quais links e publicações geram mais interesse.',
    steps: [
      'Produto e oferta organizados.',
      'Peça e copy preparadas.',
      'Link comercial definido.',
      'Distribuição nos canais contratados.',
      'Acompanhamento de cliques e dados disponíveis.',
    ],
    beforeLabel: 'Antes — foco apenas na oferta',
    before: 'Organizador com desconto. Aproveite!',
    afterLabel: 'Depois — foco na necessidade',
    after:
      'Quer aproveitar melhor o espaço da sua casa? Veja como este organizador pode ajudar na rotina e confira os detalhes, preço e disponibilidade.',
    note: 'Exemplo de comunicação. Características, disponibilidade e condições precisam ser confirmadas antes da publicação.',
    receives:
      'Organização de produtos, planejamento de conteúdo, textos e peças, distribuição e acompanhamento dos dados disponíveis.',
  },
} as const;

export const GOVERNANCE_ROWS = [
  {
    operadigi: 'Planejamento e execução do escopo',
    client: 'Objetivos e informações do negócio',
  },
  {
    operadigi: 'Produção dos materiais',
    client: 'Validação de informações e aprovações',
  },
  {
    operadigi: 'Organização das entregas',
    client: 'Disponibilização de acessos',
  },
  {
    operadigi: 'Acompanhamento dos indicadores disponíveis',
    client: 'Dados e registros comerciais',
  },
  {
    operadigi: 'Análise e recomendações',
    client: 'Decisões comerciais e operacionais internas',
  },
];

export const CLIENT_DELIVERABLES = [
  {
    title: 'Diagnóstico e planejamento',
    items: [
      'Levantamento da presença digital',
      'Análise das informações disponíveis',
      'Planejamento de prioridades',
      'Calendário editorial e pauta',
    ],
  },
  {
    title: 'Produção e execução',
    items: [
      'Conteúdos e materiais conforme escopo',
      'Textos e campanhas',
      'Organização da distribuição',
      'Acompanhamento da execução',
    ],
  },
  {
    title: 'Análise e evolução',
    items: [
      'Indicadores contratados',
      'Relatórios',
      'Interpretação dos dados',
      'Recomendações e prioridades seguintes',
    ],
  },
];

export const ABOUT_PRINCIPLES = [
  'Clareza sobre o escopo.',
  'Responsabilidade na execução.',
  'Comunicação orientada ao consumidor.',
  'Decisões apoiadas por dados.',
  'Transparência sobre limites e integrações.',
  'Evolução contínua.',
];

export const CHANNEL_SCOPE_NOTE =
  'Os canais e recursos utilizados são definidos de acordo com o segmento, os acessos disponíveis e o escopo contratado.';

export const CHANNEL_GROUPS = [
  {
    id: 'redes',
    title: 'Redes sociais',
    platforms: ['Instagram', 'Facebook'],
    activities: [
      'Planejamento editorial',
      'Artes e carrosséis',
      'Stories',
      'Legendas e copy',
      'Roteiros para Reels',
      'Campanhas e criativos',
      'Organização da publicação',
      'Distribuição conforme escopo',
    ],
  },
  {
    id: 'relacionamento',
    title: 'Relacionamento',
    platforms: ['WhatsApp Business'],
    activities: [
      'Links de contato',
      'Direcionamento para atendimento',
      'Organização de mensagens',
      'Fluxos de interação contratados',
      'Automação, quando tecnicamente disponível e homologada',
    ],
  },
  {
    id: 'busca',
    title: 'Busca e presença digital',
    platforms: ['Google', 'Google Business Profile', 'Google Ads, quando contratado'],
    activities: [
      'Presença local',
      'Conteúdo para páginas',
      'Busca orgânica, conforme escopo',
      'Campanhas de anúncios, quando contratadas',
    ],
  },
  {
    id: 'proprios',
    title: 'Canais próprios',
    platforms: ['Sites', 'Landing pages', 'Lojas virtuais', 'Páginas comerciais'],
    activities: [
      'Conteúdo',
      'Copy',
      'Chamadas para conversão',
      'Organização das informações',
      'Acompanhamento de tráfego e eventos disponíveis',
    ],
  },
  {
    id: 'marketplaces',
    title: 'Marketplaces e afiliados',
    platforms: ['Shopee', 'Mercado Livre', 'Amazon'],
    activities: [
      'Organização de produtos e ofertas',
      'Conteúdo promocional',
      'Links rastreáveis',
      'Organização da distribuição',
      'Acompanhamento de cliques e dados disponíveis',
    ],
  },
];

export const SERVICE_EXPERIENCE_STEPS = [
  {
    step: '01',
    title: 'Responsabilidade pela operação',
    detail: 'A empresa sabe quem acompanha o trabalho contratado.',
  },
  {
    step: '02',
    title: 'Comunicação e organização das solicitações',
    detail: 'Pedidos, materiais e pendências entram por um caminho combinado e ficam registrados.',
  },
  {
    step: '03',
    title: 'Planejamento, aprovações e acompanhamento das entregas',
    detail: 'O ciclo de produção segue o escopo acordado, com o que depende de validação visível para o contratante.',
  },
  {
    step: '04',
    title: 'Relatórios e evolução',
    detail: 'Os indicadores disponíveis são organizados e interpretados para o próximo ciclo.',
  },
];

export const REAL_ESTATE_CHANNELS = [
  'Instagram',
  'Facebook',
  'WhatsApp Business',
  'Google',
  'Site e landing pages',
  'Portais, conforme acesso e contratação',
];

export const REAL_ESTATE_ACTIVITIES = [
  'Organização dos imóveis prioritários para divulgação',
  'Análise de público e posicionamento',
  'Calendário editorial',
  'Conteúdo institucional',
  'Textos comerciais dos imóveis',
  'Artes e carrosséis',
  'Roteiros e vídeos',
  'Campanhas promocionais',
  'Organização da distribuição',
  'Links e caminhos de contato',
  'Análise de comentários e dúvidas',
  'Acompanhamento dos indicadores disponíveis',
];

export const REAL_ESTATE_METRICS = [
  'Alcance e engajamento',
  'Cliques',
  'Origem dos contatos',
  'Leads registrados',
  'Evolução para visitas e propostas, quando houver CRM ou registros confiáveis',
  'Reputação e avaliações disponíveis',
];

export const ECOMMERCE_CHANNELS = [
  'Instagram',
  'Facebook',
  'WhatsApp Business',
  'Google',
  'Site e loja virtual',
  'Shopee',
  'Mercado Livre',
  'Amazon',
];

export const ECOMMERCE_ACTIVITIES = [
  'Organização de produtos e categorias',
  'Inteligência de ofertas',
  'Planejamento comercial e editorial',
  'Calendário',
  'Descrições e copy',
  'Criativos promocionais',
  'Carrosséis e Stories',
  'Roteiros de vídeos',
  'Distribuição',
  'Organização de links rastreáveis',
  'Acompanhamento de cliques',
  'Análise de vendas e comissões quando disponíveis',
];

export const ECOMMERCE_STORE_METRICS = [
  'Alcance',
  'Engajamento',
  'Cliques',
  'CTR',
  'Sessões',
  'Pedidos',
  'Receita',
  'Ticket médio',
  'Clientes únicos',
  'Recompra',
  'Receita média por cliente',
  'Margem',
];

export const AFFILIATE_METRICS = [
  'Cliques',
  'Vendas atribuídas',
  'GMV',
  'Comissões',
];

export const CONSUMER_VOICE_ITEMS = [
  'Comentários',
  'Dúvidas recorrentes',
  'Avaliações',
  'Objeções',
  'Reclamações',
  'Percepções sobre a marca',
];
