export type RadarCategory =
  | 'Ideias e campanhas'
  | 'Comportamento'
  | 'Marketing na prática'
  | 'Dados e experiência';

export type RadarSegment = 'Ambos' | 'Imobiliárias' | 'E-commerce';

export interface RadarArticle {
  id: string;
  category: RadarCategory;
  segment: RadarSegment;
  title: string;
  subtitle: string;
  readMinutes: number;
  coverMotif: 'waves' | 'grid' | 'dialogue' | 'bars' | 'compass' | 'layers';
  whatHappened: string[];
  whyItMatters: string[];
  howToApply: {
    imobiliaria: string;
    ecommerce: string;
  };
  takeaway: string;
  relatedIds: string[];
  author: 'Radar OPERADigi';
  illustrative: true;
  sourcesNote: string;
}

export const RADAR_CATEGORIES: ('Todos' | RadarCategory)[] = [
  'Todos',
  'Ideias e campanhas',
  'Comportamento',
  'Marketing na prática',
  'Dados e experiência',
];

export const RADAR_ARTICLES: RadarArticle[] = [
  {
    id: 'campanhas-utilidade-real',
    category: 'Ideias e campanhas',
    segment: 'Ambos',
    title: 'Como transformar conteúdo útil em campanhas mais relevantes',
    subtitle: 'Por que uma peça que ajuda a decidir sustenta melhor a atenção do que um anúncio genérico.',
    readMinutes: 5,
    coverMotif: 'waves',
    whatHappened: [
      'Campanhas que resolvem uma dúvida concreta do consumidor ou participam de conversas reais costumam sustentar mais atenção do que anúncios focados apenas em slogans.',
      'A lógica mudou: o público silencia rapidamente mensagens que parecem panfletos, mas salva e compartilha conteúdos que organizam uma decisão difícil.',
    ],
    whyItMatters: [
      'Para pequenas e médias empresas, tentar competir apenas em volume ou desconto reduz margem e gera fadiga. Criatividade útil constrói lembrança antes mesmo da necessidade imediata de compra.',
      'Quando a marca ensina o critério certo de escolha, ela reduz a resistência na hora do atendimento comercial.',
    ],
    howToApply: {
      imobiliaria:
        'Em vez de postar apenas "apartamento incrível", crie séries curtas mostrando o que avaliar em insolação, ruído, planta e taxa de condomínio antes de agendar visita.',
      ecommerce:
        'Troque anúncios genéricos de preço por comparativos práticos de uso, durabilidade e combinações que ajudem o cliente a escolher sem arrependimento.',
    },
    takeaway: 'Antes de aprovar um post, pergunte: alguém salvaria isso para decidir melhor depois?',
    relatedIds: ['conteudo-desperta-interesse', 'comentarios-como-pesquisa'],
    author: 'Radar OPERADigi',
    illustrative: true,
    sourcesNote:
      'Observação editorial da OPERADigi. Não cita pesquisa proprietária nem resultado de cliente.',
  },
  {
    id: 'conteudo-desperta-interesse',
    category: 'Marketing na prática',
    segment: 'Ambos',
    title: 'Por que alguns conteúdos despertam interesse — e outros passam invisíveis',
    subtitle: 'Análise direta de gancho inicial, especificidade, copy e chamada comercial.',
    readMinutes: 4,
    coverMotif: 'grid',
    whatHappened: [
      'Duas empresas podem anunciar o mesmo tipo de produto ou imóvel no mesmo dia e receber respostas completamente diferentes. A diferença raramente está no algoritmo sozinho: costuma estar na clareza dos primeiros segundos e no próximo passo oferecido.',
      'Textos vagos como "excelente oportunidade" exigem esforço demais do leitor para entender se aquilo serve para ele.',
    ],
    whyItMatters: [
      'Pesquisas de leitura digital reforçam que as pessoas escaneiam títulos e frases curtas antes de decidir se aprofundar. Sem contexto claro logo no início, a atenção se perde.',
      'Uma copy orientada à situação real do comprador qualifica melhor quem chama no Direct ou WhatsApp.',
    ],
    howToApply: {
      imobiliaria:
        'Abra carrosséis e Reels nomeando o perfil do imóvel e do morador ("Para quem trabalha perto do centro e precisa de escritório separado") e feche com palavra-chave ou link específico.',
      ecommerce:
        'Mostre a objeção que o produto resolve na primeira linha, exiba o benefício visualmente e direcione para o link rastreável daquele item exato.',
    },
    takeaway: 'Especificidade gera identificação. Identificação gera clique qualificado.',
    relatedIds: ['campanhas-utilidade-real', 'rotina-sem-improviso'],
    author: 'Radar OPERADigi',
    illustrative: true,
    sourcesNote:
      'Observação editorial da OPERADigi. Não cita pesquisa proprietária nem resultado de cliente.',
  },
  {
    id: 'comentarios-como-pesquisa',
    category: 'Comportamento',
    segment: 'Ambos',
    title: 'O que seus clientes estão tentando dizer nos comentários e avaliações',
    subtitle: 'Como transformar perguntas repetidas em pautas, ajustes de copy e melhorias de experiência.',
    readMinutes: 4,
    coverMotif: 'dialogue',
    whatHappened: [
      'A maior fonte de pauta gratuita de qualquer empresa já está registrada nas dúvidas do Direct, nos comentários dos posts, nas conversas de WhatsApp e nas avaliações de pós-venda.',
      'Ainda assim, muitas operações tratam essas mensagens apenas como tarefa operacional rápida e nunca registram padrões.',
    ],
    whyItMatters: [
      'Quando cinco pessoas perguntam a mesma coisa sobre entrega, metragem ou condição de pagamento, há um atrito real travando conversão.',
      'Responder essas dúvidas publicamente aumenta a confiança de quem lê em silêncio — que geralmente é a maioria do público.',
    ],
    howToApply: {
      imobiliaria:
        'Compile as 10 dúvidas mais frequentes dos atendimentos da semana (documentação, vaga, condomínio, pet) e transforme em pautas fixas de carrossel e Stories.',
      ecommerce:
        'Use perguntas de frete, medidas e troca para revisar descrições de produto e produzir vídeos curtos eliminando objeções antes do carrinho.',
    },
    takeaway: 'Cada dúvida repetida no atendimento é uma pauta de alta intenção esperando para ser publicada.',
    relatedIds: ['numeros-revelam-negocio', 'campanhas-utilidade-real'],
    author: 'Radar OPERADigi',
    illustrative: true,
    sourcesNote:
      'Observação editorial da OPERADigi. Não cita pesquisa proprietária nem resultado de cliente.',
  },
  {
    id: 'numeros-revelam-negocio',
    category: 'Dados e experiência',
    segment: 'Ambos',
    title: 'O que os números revelam além das curtidas: ticket médio, cliques e recorrência',
    subtitle: 'Um guia simples para empresários interpretarem indicadores sem afundar em planilhas.',
    readMinutes: 6,
    coverMotif: 'bars',
    whatHappened: [
      'Muitas empresas recebem relatórios mensais cheios de impressões e curtidas, mas continuam sem saber quais ações realmente encaminham clientes para o comercial ou para a loja.',
      'Sem rastreamento de links e separação entre volume de alcance e intenção de compra, decisões de pauta acabam virando palpite.',
    ],
    whyItMatters: [
      'Acompanhar cliques rastreáveis, ticket médio, recorrência e taxa de resposta permite alocar energia onde o retorno operacional é visível.',
      'Comparar sempre o mesmo indicador no mesmo período evita distorções e mostra tendências reais de melhoria.',
    ],
    howToApply: {
      imobiliaria:
        'Use links parametrizados distintos por bairro, imóvel e formato (Reels vs. Carrossel) para identificar o que gera pedidos reais de ficha ou visita.',
      ecommerce:
        'Monitore cliques por oferta, receita média por pedido e recompra para decidir quais produtos merecem destaque recorrente.',
    },
    takeaway: 'Curtida mede reação rápida; clique rastreado e ticket médio orientam decisão de negócio.',
    relatedIds: ['comentarios-como-pesquisa', 'links-que-explicam-origem'],
    author: 'Radar OPERADigi',
    illustrative: true,
    sourcesNote:
      'Observação editorial da OPERADigi. Não cita pesquisa proprietária nem resultado de cliente.',
  },
  {
    id: 'rotina-sem-improviso',
    category: 'Marketing na prática',
    segment: 'Imobiliárias',
    title: 'Como estruturar a divulgação semanal de uma imobiliária sem depender de improviso',
    subtitle: 'Priorização de carteira, roteiros simples para corretores e organização de links.',
    readMinutes: 5,
    coverMotif: 'compass',
    whatHappened: [
      'Na maioria das imobiliárias, a divulgação acontece em picos: semana cheia quando chega um lançamento, silêncio completo quando a equipe comercial entra em rotina intensa de visitas.',
      'Esse vaivém reduz a lembrança da marca justamente com quem está pesquisando imóveis por várias semanas antes de decidir.',
    ],
    whyItMatters: [
      'O comprador de imóvel tem jornada longa. Constância editorial mantém sua imobiliária presente durante toda a pesquisa, sem depender exclusivamente de portais disputados.',
      'Um roteiro claro de 45 segundos economiza tempo do corretor e padroniza a apresentação da carteira.',
    ],
    howToApply: {
      imobiliaria:
        'Separe 3 categorias semanais: um imóvel destaque com link direto, um carrossel respondendo dúvida de compra/locação e um tour rápido gravado com roteiro pronto.',
      ecommerce:
        'A mesma disciplina vale para varejo: alterne produto âncora, comparativo prático e oferta do ciclo com calendário aprovado antes da segunda-feira.',
    },
    takeaway: 'Consistência sustentável vence maratonas criativas que param na segunda semana.',
    relatedIds: ['conteudo-desperta-interesse', 'links-que-explicam-origem'],
    author: 'Radar OPERADigi',
    illustrative: true,
    sourcesNote:
      'Observação editorial da OPERADigi. Não cita pesquisa proprietária nem resultado de cliente.',
  },
  {
    id: 'links-que-explicam-origem',
    category: 'Dados e experiência',
    segment: 'E-commerce',
    title: 'Links comerciais rastreáveis: o detalhe simples que organiza sua divulgação',
    subtitle: 'Por que usar o mesmo link genérico na bio esconde o desempenho real de cada campanha.',
    readMinutes: 4,
    coverMotif: 'layers',
    whatHappened: [
      'Quando uma loja virtual ou imobiliária divulga cinco ofertas diferentes apontando para o mesmo endereço genérico, perde a capacidade de saber qual peça despertou interesse.',
      'Parâmetros simples de origem (UTM) resolvem essa cegueira sem exigir ferramentas complexas para o cliente final.',
    ],
    whyItMatters: [
      'Com links identificados por canal, formato e campanha, a equipe consegue enxergar rapidamente o que merece repetição e o que precisa de nova abordagem.',
      'Isso também protege o orçamento de tempo e criação, evitando insistir em formatos sem tração.',
    ],
    howToApply: {
      imobiliaria:
        'Crie um destino específico por imóvel ou empreendimento com identificação do canal (Reels, Stories, grupo de WhatsApp) antes de disparar.',
      ecommerce:
        'Separe links por coleção, oferta principal e formato de divulgação — facilitando consolidar cliques e vendas disponíveis no fechamento mensal.',
    },
    takeaway: 'Se você não identifica de onde veio o clique, toda decisão de conteúdo volta a ser tentativa e erro.',
    relatedIds: ['numeros-revelam-negocio', 'rotina-sem-improviso'],
    author: 'Radar OPERADigi',
    illustrative: true,
    sourcesNote:
      'Observação editorial da OPERADigi. Não cita pesquisa proprietária nem resultado de cliente.',
  },
];

export interface LearningTrail {
  id: string;
  number: string;
  title: string;
  description: string;
  lessons: string[];
  exercise: string;
  ctaLabel: string;
  ctaRoute: 'imobiliarias' | 'ecommerce' | 'solucoes' | 'laboratorio';
}

export const LEARNING_TRAILS: LearningTrail[] = [
  {
    id: 'trilha-organizacao',
    number: 'Trilha 1',
    title: 'Organizando o marketing da minha empresa',
    description: 'Saia da publicação por improviso e monte uma base editorial previsível.',
    lessons: [
      'Como diagnosticar minha presença digital?',
      'Como entender meu público?',
      'Como planejar uma semana de conteúdo?',
      'Como criar comunicações que convertem?',
    ],
    exercise: 'Escolha 3 dúvidas reais de clientes desta semana e defina formato e chamada para cada uma.',
    ctaLabel: 'Abrir Planejador Semanal',
    ctaRoute: 'laboratorio',
  },
  {
    id: 'trilha-experiencia',
    number: 'Trilha 2',
    title: 'Melhorando a experiência dos meus clientes',
    description: 'Use comentários, mensagens e avaliações para reduzir atritos e gerar recorrência.',
    lessons: [
      'Como ouvir meus consumidores?',
      'Como responder comentários e avaliações?',
      'Como acompanhar a reputação?',
      'Como melhorar a recorrência?',
    ],
    exercise: 'Revise os últimos 20 comentários ou mensagens recebidas e classifique os 2 temas mais repetidos.',
    ctaLabel: 'Conhecer Soluções',
    ctaRoute: 'solucoes',
  },
  {
    id: 'trilha-dados',
    number: 'Trilha 3',
    title: 'Tomando decisões com dados',
    description: 'Troque achismos por leitura objetiva de cliques, ticket médio e referências externas.',
    lessons: [
      'Como interpretar cliques e conversões?',
      'Como calcular ticket médio?',
      'Como medir recompra e receita por cliente?',
      'Como comparar resultados com o mercado?',
    ],
    exercise: 'Calcule seu ticket médio e receita por cliente atual no Simulador do Laboratório.',
    ctaLabel: 'Abrir Simulador de Ticket Médio',
    ctaRoute: 'laboratorio',
  },
];

export const MATURITY_QUESTIONS: {
  id: string;
  area: 'Estratégia' | 'Conteúdo' | 'Distribuição' | 'Dados';
  question: string;
}[] = [
  {
    id: 'q1',
    area: 'Estratégia',
    question: 'As personas, objeções e prioridades comerciais estão documentadas antes de criar posts?',
  },
  {
    id: 'q2',
    area: 'Estratégia',
    question: 'Existe um critério claro para escolher quais imóveis ou produtos divulgar primeiro?',
  },
  {
    id: 'q3',
    area: 'Conteúdo',
    question: 'Sua empresa consegue manter um calendário semanal consistente sem depender de tempo livre?',
  },
  {
    id: 'q4',
    area: 'Conteúdo',
    question: 'Os textos e roteiros falam de benefícios práticos em vez de repetir apenas ficha técnica?',
  },
  {
    id: 'q5',
    area: 'Distribuição',
    question: 'Comentários e perguntas recebem encaminhamento organizado para atendimento ou compra?',
  },
  {
    id: 'q6',
    area: 'Distribuição',
    question: 'As ofertas publicadas usam links comerciais específicos em vez de um link único genérico?',
  },
  {
    id: 'q7',
    area: 'Dados',
    question: 'Você sabe quais publicações e canais geraram mais cliques no último mês?',
  },
  {
    id: 'q8',
    area: 'Dados',
    question: 'Os números são comparados com seu histórico próprio e com referências externas confiáveis?',
  },
];

export const PRESENCE_CHECKLIST_ITEMS: { id: string; category: string; label: string }[] = [
  { id: 'c1', category: 'Perfil', label: 'Bio explica claramente o que a empresa faz e para quem.' },
  { id: 'c2', category: 'Perfil', label: 'Link de contato direto funciona e está atualizado no celular.' },
  { id: 'c3', category: 'Conteúdo', label: 'Publicações acontecem com cadência semanal previsível.' },
  { id: 'c4', category: 'Conteúdo', label: 'Há equilíbrio entre conteúdo útil, prova visual e oferta direta.' },
  { id: 'c5', category: 'Comunicação', label: 'Legendas começam respondendo a uma situação concreta do público.' },
  { id: 'c6', category: 'Comunicação', label: 'Cada post comercial termina com uma única próxima ação clara.' },
  { id: 'c7', category: 'Interações', label: 'Comentários e Directs têm responsável ou fluxo de encaminhamento.' },
  { id: 'c8', category: 'Links', label: 'Links de divulgação possuem identificação de origem (UTM).' },
  { id: 'c9', category: 'Dados', label: 'Cliques por conteúdo são revisados ao menos uma vez por mês.' },
  { id: 'c10', category: 'Dados', label: 'Decisões de pauta do próximo ciclo consideram o desempenho anterior.' },
];

export const COPY_COMPARISONS = [
  {
    id: 'imovel',
    label: 'Imóvel (2 quartos)',
    generic:
      'Lindo apartamento em ótima localização! Excelente oportunidade imperdível. Entre em contato agora pelo WhatsApp para mais informações.',
    improved:
      'Para quem trabalha perto do centro e valoriza silêncio: 2 quartos com janela acústica, 1 vaga coberta e área de serviço separada. Comente FICHA para receber planta e condições atualizadas.',
    improvements: [
      'Define o perfil do morador logo na abertura.',
      'Substitui adjetivos vagos por atributos verificáveis.',
      'Oferece próximo passo específico e rastreável.',
    ],
  },
  {
    id: 'ecommerce',
    label: 'E-commerce (Organizador)',
    generic:
      'Super oferta da semana! Kit organizador com ótimo preço e entrega rápida. Clique no link da bio e aproveite antes que acabe!',
    improved:
      'Cozinha pequena sem espaço na bancada? Este kit modular empilhável libera até 1 prateleira inteira sem furar parede. Veja as medidas reais e opções no link direto deste post.',
    improvements: [
      'Começa pelo incômodo prático que o produto resolve.',
      'Responde a objeção oculta (instalação sem furar).',
      'Encaminha para o link exato da oferta, não para a bio genérica.',
    ],
  },
  {
    id: 'servico',
    label: 'Consultoria B2B',
    generic:
      'Somos uma empresa inovadora e completa de soluções digitais. Venha transformar seus resultados com nossa equipe!',
    improved:
      'Sua empresa precisa divulgar com consistência, mas ninguém tem tempo de planejar, criar e medir tudo? A OPERADigi assume a rotina semanal com entregas claras e análise mensal.',
    improvements: [
      'Evita jargões abstratos ("inovadora", "transformar").',
      'Reconhece a dor operacional do empresário.',
      'Explica objetivamente o serviço assumido.',
    ],
  },
];
