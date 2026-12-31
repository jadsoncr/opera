import { ArrowRight } from 'lucide-react';
import { EditorialCover } from '../components/EditorialCover';
import { EvaluationForm } from '../components/EvaluationForm';
import { HeroStrategyModule } from '../components/HeroStrategyModule';
import { RADAR_ARTICLES } from '../data/editorialData';
import { BUYER_PAINS_THREE, METHODOLOGY_CYCLE, PageRoute } from '../data/siteData';
import { trackAssessmentClick } from '../utils/analytics';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenArticle: (articleId: string) => void;
}

export function HomePage({ onNavigate, onOpenArticle }: HomePageProps) {
  const featuredArticles = RADAR_ARTICLES.slice(0, 3);
  const [leadArticle, ...secondaryArticles] = featuredArticles;

  return (
    <main>
      <section className="border-b border-line bg-white">
        <div className="site-container py-16 sm:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-ink-subtle">
                OPERADigi — Operações de Marketing Digital
              </p>
              <h1 className="mt-5 max-w-3xl">
                Você cuida do negócio. Nós organizamos e executamos sua operação de marketing digital.
              </h1>
              <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ink-muted sm:text-lg">
                A OPERADigi assume atividades de planejamento, produção,
                distribuição e acompanhamento, conectando comunicação,
                relacionamento e inteligência de dados em uma operação
                terceirizada e gerenciada.
              </p>
              <p className="mt-5 text-base font-medium text-plum-900">
                Sua operação de marketing, gerenciada com inteligência.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    trackAssessmentClick('home_hero');
                    onNavigate('contato');
                  }}
                  className="btn-primary"
                >
                  Avaliar minha operação
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('como-trabalhamos')}
                  className="btn-secondary"
                >
                  Conhecer como trabalhamos
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <HeroStrategyModule />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2>Marketing não é apenas publicar. É saber o que fazer, por que fazer e como acompanhar.</h2>
            <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-muted sm:text-lg">
              Uma operação consistente começa pelo entendimento do negócio,
              transforma prioridades em planejamento, executa a comunicação e
              acompanha os sinais que orientam a próxima decisão.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_CYCLE.map((stage) => (
              <li key={stage.step} className="border-t border-line pt-5">
                <span className="text-sm font-semibold text-violet-600 tabular-nums">
                  {stage.step}
                </span>
                <h3 className="mt-3">{stage.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <h2 className="max-w-3xl">Sua operação de marketing enfrenta algum desses desafios?</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {BUYER_PAINS_THREE.map((pain) => (
              <article key={pain.id} className="border-t border-line pt-6">
                <h3>{pain.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {pain.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2>Dois segmentos, duas jornadas</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <article className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onNavigate('imobiliarias')}
                className="block w-full cursor-pointer text-left"
              >
                <EditorialCover
                  motif="compass"
                  variant="segment-realestate"
                  aspectClass="aspect-[16/9]"
                  roundedClass="rounded-xl"
                  alt="Residência contemporânea, referência visual do mercado imobiliário"
                />
              </button>
              <h3 className="mt-6">Imobiliárias</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted">
                Organização da divulgação, comunicação, relacionamento e
                acompanhamento da operação imobiliária.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('imobiliarias')}
                className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-base font-semibold text-plum-900 hover:text-violet-700"
              >
                Conhecer a jornada para imobiliárias
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>

            <article className="lg:col-span-5">
              <button
                type="button"
                onClick={() => onNavigate('ecommerce')}
                className="block w-full cursor-pointer text-left"
              >
                <EditorialCover
                  motif="layers"
                  variant="segment-ecommerce"
                  aspectClass="aspect-[16/9]"
                  roundedClass="rounded-xl"
                  alt="Produto, conteúdo comercial e distribuição digital"
                />
              </button>
              <h3 className="mt-6">E-commerce e afiliados</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Inteligência de produtos e ofertas, planejamento de conteúdo,
                distribuição e análise dos dados comerciais disponíveis.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('ecommerce')}
                className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-base font-semibold text-plum-900 hover:text-violet-700"
              >
                Conhecer a jornada para e-commerce
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-12 md:py-16">
        <div className="site-container">
          <p className="text-sm font-medium text-ink-subtle">Exemplos ilustrativos</p>
          <h2 className="mt-3 max-w-3xl">Como a operação pensa antes de executar</h2>
          <div className="mt-8 overflow-hidden rounded-xl border border-line lg:grid lg:grid-cols-2 lg:grid-rows-[auto_auto_auto_auto]">
            <article className="grid gap-6 p-6 sm:p-8 lg:row-span-4 lg:grid-rows-subgrid lg:gap-7 lg:border-r lg:border-line">
              <header>
                <p className="text-sm font-medium text-violet-600">Imobiliária</p>
                <h3 className="mt-3 max-w-md">A carteira existe. A divulgação ainda trata todos os imóveis da mesma forma.</h3>
              </header>
              <div>
                <p className="text-sm font-semibold text-violet-600">01 · Situação</p>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
                  Vários imóveis recebem a mesma abordagem, sem destacar diferenciais nem perfis de compradores.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-violet-600">02 · Decisão</p>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
                  Priorizar imóveis, identificar públicos e desenvolver uma linha editorial.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-violet-600">03 · Execução</p>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
                  Planejar textos, peças, roteiros e calendário de divulgação.
                </p>
              </div>
            </article>
            <article className="grid gap-6 border-t border-line p-6 sm:p-8 lg:row-span-4 lg:grid-rows-subgrid lg:gap-7 lg:border-t-0">
              <header>
                <p className="text-sm font-medium text-violet-600">E-commerce</p>
                <h3 className="mt-3 max-w-md">A loja divulga produtos. A comunicação ainda se resume a preço e desconto.</h3>
              </header>
              <div>
                <p className="text-sm font-semibold text-violet-600">01 · Situação</p>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
                  A comunicação não evidencia diferenciais, necessidades e usos do produto.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-violet-600">02 · Decisão</p>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
                  Organizar a comunicação em torno do consumidor e da proposta comercial.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-violet-600">03 · Execução</p>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
                  Criar copy, peça, sequência editorial e distribuição.
                </p>
              </div>
            </article>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Raciocínio operacional ilustrativo. Sem clientes, cases ou resultados reais.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-ink-subtle">Radar OPERADigi</p>
              <h2 className="mt-2">Ideias, comportamento e dados para decisões melhores.</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('radar')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-base font-semibold text-plum-900 hover:text-violet-700"
            >
              Abrir o Radar
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {leadArticle && (
            <article className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
              <button
                type="button"
                onClick={() => onOpenArticle(leadArticle.id)}
                className="block w-full cursor-pointer text-left lg:col-span-7"
              >
                <EditorialCover motif={leadArticle.coverMotif} alt={leadArticle.title} aspectClass="aspect-[16/9]" />
              </button>
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-violet-600">{leadArticle.category}</p>
                <h3 className="article-title-featured mt-2">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(leadArticle.id)}
                    className="cursor-pointer text-left hover:text-violet-700"
                  >
                    {leadArticle.title}
                  </button>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">{leadArticle.subtitle}</p>
              </div>
            </article>
          )}

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {secondaryArticles.map((article) => (
              <article key={article.id} className="border-t border-line pt-5">
                <p className="text-sm font-medium text-violet-600">{article.category}</p>
                <h3 className="article-title-secondary mt-2">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="cursor-pointer text-left hover:text-violet-700"
                  >
                    {article.title}
                  </button>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EvaluationForm
        heading="Vamos entender o que sua empresa precisa organizar no marketing?"
        subheading="Conte o cenário atual. O site prepara um resumo para você encaminhar pelo WhatsApp ou e-mail. A OPERADigi só recebe a solicitação depois desse envio."
      />
    </main>
  );
}
