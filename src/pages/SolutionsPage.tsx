import { ArrowRight } from 'lucide-react';
import { EvaluationForm } from '../components/EvaluationForm';
import { ServiceFronts } from '../components/ServiceFronts';
import { COMMERCIAL_MODEL, PageRoute } from '../data/siteData';
import { trackAssessmentClick } from '../utils/analytics';

interface SolutionsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const QUESTIONS = [
  {
    title: 'O que pode ser terceirizado?',
    text: 'A rotina de planejamento, produção, distribuição, relacionamento e acompanhamento da operação de marketing digital, conforme o escopo contratado.',
  },
  {
    title: 'O que fica sob responsabilidade da OPERADigi?',
    text: 'Organizar e executar as atividades combinadas, com responsável, entregas e leitura dos indicadores disponíveis.',
  },
  {
    title: 'O que o cliente recebe?',
    text: 'Diagnóstico e planejamento, produção e execução, análise e recomendações para o próximo ciclo.',
  },
  {
    title: 'Como a operação evolui?',
    text: 'O ciclo Escutamos, Planejamos, Executamos e Evoluímos orienta cada etapa, com decisões apoiadas nas informações disponíveis.',
  },
];

export function SolutionsPage({ onNavigate }: SolutionsPageProps) {
  return (
    <main>
      <section className="border-b border-line bg-white">
        <div className="site-container py-14 sm:py-20">
          <p className="text-sm font-medium text-ink-subtle">Soluções OPERADigi</p>
          <h1 className="mt-3 max-w-3xl">
            Sua empresa precisa de marketing organizado, executado e acompanhado.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            A OPERADigi assume a rotina de marketing contratada. O contratante
            permanece responsável pelos objetivos, informações comerciais,
            aprovações e decisões internas.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('imobiliarias')}
              className="btn-primary"
            >
              Solução para Imobiliárias
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ecommerce')}
              className="btn-secondary"
            >
              Solução para E-commerce
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <div className="grid gap-10 md:grid-cols-2">
            {QUESTIONS.map((item) => (
              <article key={item.title} className="border-t border-line pt-5">
                <h2 className="text-[1.5rem]">{item.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <h2>Quatro competências</h2>
          <div className="mt-10">
            <ServiceFronts />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2>Implantação, operação mensal e serviços adicionais</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {COMMERCIAL_MODEL.map((stage) => (
              <div key={stage.title} className="border-t border-line pt-6">
                <h3>{stage.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2>O que fica claro desde o início</h2>
          <ul className="mt-8 grid gap-4 text-base leading-relaxed text-ink-muted md:grid-cols-2">
            <li className="border-t border-line pt-4">A verba de anúncios é tratada separadamente.</li>
            <li className="border-t border-line pt-4">Custos externos podem ser adicionais.</li>
            <li className="border-t border-line pt-4">Automações dependem de homologação.</li>
            <li className="border-t border-line pt-4">Integrações dependem de compatibilidade.</li>
            <li className="border-t border-line pt-4 md:col-span-2">A execução comercial continua sob responsabilidade da empresa contratante.</li>
          </ul>
          <button
            type="button"
            onClick={() => {
              trackAssessmentClick('solutions_cta');
              onNavigate('contato');
            }}
            className="btn-primary mt-10"
          >
            Avaliar minha operação
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <EvaluationForm />
    </main>
  );
}
