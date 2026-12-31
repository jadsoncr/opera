import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EvaluationForm } from '../components/EvaluationForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { PackageCard } from '../components/PackageCard';
import {
  AFFILIATE_METRICS,
  COMMERCIAL_MODEL,
  ECOMMERCE_FAQ,
  ECOMMERCE_PACKAGES,
  ECOMMERCE_PAINS,
  ECOMMERCE_STORE_METRICS,
  PageRoute,
} from '../data/siteData';
import { trackAssessmentClick } from '../utils/analytics';

interface EcommercePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function EcommercePage({ onNavigate }: EcommercePageProps) {
  const scrollToForm = (source: string) => {
    trackAssessmentClick(source, { vertical: 'ecommerce' });
    const el = document.getElementById('avaliacao');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <section className="border-b border-line bg-white">
        <div className="site-container py-14 sm:py-20">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-base font-medium text-ink-muted hover:text-plum-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para início
          </button>
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-medium text-ink-subtle">
              Marketing digital para e-commerce e afiliados
            </p>
            <h1 className="mt-3">
              Sua loja tem produtos e ofertas. Sua comunicação está aproveitando esse potencial?
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              A OPERADigi organiza e executa a operação de marketing digital,
              conectando inteligência de produtos, planejamento, conteúdo,
              distribuição e acompanhamento.
            </p>
            <button
              type="button"
              onClick={() => scrollToForm('ecommerce_hero')}
              className="btn-primary mt-8"
            >
              Avaliar minha operação digital
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <h2>O que costuma travar a operação digital</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ECOMMERCE_PAINS.map((pain) => (
              <article key={pain.title} className="border-t border-line pt-5">
                <h3>{pain.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">{pain.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container max-w-3xl">
          <p className="text-sm font-medium text-ink-subtle">Exemplo ilustrativo · produto fictício</p>
          <h2 className="mt-3">A loja divulga produtos somente com preço e desconto.</h2>
          <dl className="mt-10 space-y-8">
            <div className="border-t border-line pt-5">
              <dt className="font-semibold text-plum-900">Situação</dt>
              <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                Um organizador fictício é anunciado apenas com valor promocional, sem explicar uso, necessidade ou diferencial.
              </dd>
            </div>
            <div className="border-t border-line pt-5">
              <dt className="font-semibold text-plum-900">Diagnóstico</dt>
              <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                A comunicação não evidencia diferenciais, necessidades e usos do produto.
              </dd>
            </div>
            <div className="border-t border-line pt-5">
              <dt className="font-semibold text-plum-900">Decisão</dt>
              <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                Organizar a comunicação em torno do consumidor e da proposta comercial.
              </dd>
            </div>
            <div className="border-t border-line pt-5">
              <dt className="font-semibold text-plum-900">Execução</dt>
              <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                Criar copy, peça, sequência editorial e distribuição.
              </dd>
            </div>
            <div className="border-t border-line pt-5">
              <dt className="font-semibold text-plum-900">Acompanhamento</dt>
              <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                Observar cliques, sessões, pedidos, GMV e comissões quando os dados estiverem disponíveis.
              </dd>
            </div>
          </dl>
          <p className="mt-8 text-base text-ink-muted">
            Produto e cenário fictícios, usados apenas para demonstrar o raciocínio. Não representam cliente, venda ou resultado real.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <h2>Duas leituras comerciais diferentes</h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-2">
            <article>
              <h3>E-commerce</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Acompanhamento da comunicação da loja, produtos, pedidos e
                clientes quando houver acesso às informações.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Ticket médio por pedido é receita dividida por pedidos. Receita
                média por cliente é receita dividida por clientes únicos. LTV
                exige histórico, identificadores e metodologia apropriada.
              </p>
              <ul className="mt-6 space-y-2 text-base text-plum-900">
                {ECOMMERCE_STORE_METRICS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Afiliados</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Organização de produtos, ofertas, links rastreáveis, divulgação
                e acompanhamento de vendas atribuídas e comissões disponíveis.
              </p>
              <ul className="mt-6 space-y-2 text-base text-plum-900">
                {AFFILIATE_METRICS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2>Pacotes para e-commerce</h2>
          <p className="mt-4 max-w-2xl text-base text-ink-muted">
            As diferenças estão na necessidade da operação. Sem valores fixos
            antes de entender o catálogo, os canais e as integrações homologadas.
          </p>
          <div className="mt-6">
            {ECOMMERCE_PACKAGES.map((pkg, i) => (
              <PackageCard
                key={pkg.name}
                pkg={pkg}
                index={i}
                highlighted={i === 2}
                ctaLabel="Avaliar minha operação"
                onSelect={() => scrollToForm(`package_${pkg.name}`)}
              />
            ))}
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {COMMERCIAL_MODEL.map((stage) => (
              <div key={stage.title} className="border-t border-line pt-5">
                <h3>{stage.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container max-w-4xl">
          <h2>Perguntas frequentes — E-commerce</h2>
          <div className="mt-8">
            <FaqAccordion items={ECOMMERCE_FAQ} />
          </div>
        </div>
      </section>

      <EvaluationForm
        heading="Vamos organizar a comunicação da sua loja ou operação de afiliados?"
        subheading="Conte como o catálogo é divulgado hoje. Escolha o segmento no formulário, sem opção pré-selecionada."
      />
    </main>
  );
}
