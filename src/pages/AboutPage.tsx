import { EvaluationForm } from '../components/EvaluationForm';
import { ABOUT_PRINCIPLES, PageRoute } from '../data/siteData';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main>
      <section className="border-b border-line bg-white">
        <div className="site-container py-14 sm:py-20">
          <p className="text-sm font-medium text-ink-subtle">Sobre a OPERADigi</p>
          <h1 className="mt-3 max-w-3xl">
            Uma empresa especializada em assumir operações de marketing digital.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            A OPERADigi organiza e executa atividades recorrentes de marketing
            digital. O modelo combina operação terceirizada, contratação por
            implantação e mensalidade, e trabalho conjunto com a estrutura da
            empresa contratante.
          </p>
          <p className="mt-4 max-w-2xl text-base font-medium text-plum-900">
            Sua operação digital. Nossa execução.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2>Nossa visão</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              <p>
                Você cuida do negócio. Nós organizamos e executamos sua operação
                de marketing digital.
              </p>
              <p>
                Marketing organizado começa pelo entendimento do negócio, segue
                com prioridades claras e só então entra em produção, distribuição
                e acompanhamento.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2>Nosso modelo de trabalho</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              <p>
                Assumimos a rotina contratada: escutamos, planejamos, executamos
                e evoluímos. A empresa contratante permanece responsável pelos
                objetivos, produtos, preços, estoque, orçamento, aprovações,
                equipe comercial e decisões internas.
              </p>
              <p>
                A contratação se organiza em implantação, operação mensal e
                serviços adicionais. Não publicamos preços antes de dimensionar
                o escopo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2>Princípios</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {ABOUT_PRINCIPLES.map((principle) => (
              <li key={principle} className="border-t border-line py-4 text-lg text-plum-900">
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2>Responsabilidades e transparência</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              <p>
                A OPERADigi responde pela operação de marketing combinada no
                escopo. A execução comercial, o atendimento de interessados e as
                decisões internas continuam com a empresa contratante.
              </p>
              <p className="font-medium text-plum-900">
                Nossa atuação é definida com clareza.
              </p>
              <p>
                Cada operação possui escopo, responsabilidades e critérios de
                execução definidos. Integrações, automações e recursos adicionais
                são incorporados após avaliação de compatibilidade e homologação.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate('como-trabalhamos')}
                className="btn-primary"
              >
                Conhecer como trabalhamos
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contato')}
                className="btn-secondary"
              >
                Avaliar minha operação
              </button>
            </div>
          </div>
        </div>
      </section>

      <EvaluationForm />
    </main>
  );
}
