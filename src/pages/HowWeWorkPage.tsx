import { ArrowRight } from 'lucide-react';
import { EvaluationForm } from '../components/EvaluationForm';
import { ResponsibilityTable } from '../components/ResponsibilityTable';
import { ServiceExperience } from '../components/ServiceExperience';
import {
  CLIENT_DELIVERABLES,
  CYCLE_DETAILS,
  PageRoute,
} from '../data/siteData';

interface HowWeWorkPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function HowWeWorkPage({ onNavigate }: HowWeWorkPageProps) {
  return (
    <main>
      <section className="border-b border-line bg-white">
        <div className="site-container py-14 sm:py-20">
          <p className="text-sm font-medium text-ink-subtle">Como trabalhamos</p>
          <h1 className="mt-3 max-w-3xl">
            Escutamos, planejamos, executamos e evoluímos a operação contratada.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Cada etapa usa informações do negócio, toma uma decisão e contribui
            para a rotina contratada. O ciclo é único.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2>O ciclo da operação</h2>
          <div className="mt-12 space-y-12">
            {CYCLE_DETAILS.map((stage) => (
              <article key={stage.step} className="border-t border-line pt-8">
                <p className="text-sm font-semibold text-violet-600">
                  {stage.step}
                </p>
                <h3 className="mt-2">{stage.title}</h3>
                <dl className="mt-5 grid gap-6 md:grid-cols-2">
                  <div>
                    <dt className="text-sm font-semibold text-plum-900">O que fazemos</dt>
                    <dd className="mt-2 text-base leading-relaxed text-ink-muted">{stage.does}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-plum-900">O que isso orienta</dt>
                    <dd className="mt-2 text-base leading-relaxed text-ink-muted">{stage.orients}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <ServiceExperience />
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2>O que o cliente recebe</h2>
          <p className="mt-4 max-w-2xl text-base text-ink-muted">
            A periodicidade e a quantidade de cada entrega são definidas no
            contrato.
          </p>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {CLIENT_DELIVERABLES.map((group) => (
              <div key={group.title} className="border-t border-line pt-6">
                <h3>{group.title}</h3>
                <ul className="mt-4 space-y-2 text-base text-ink-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <h2>Governança</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-muted">
            A OPERADigi assume a operação de marketing contratada. Objetivos,
            produto, preço, estoque, orçamento, aprovações e decisões comerciais
            permanecem com a empresa contratante.
          </p>
          <div className="mt-8">
            <ResponsibilityTable />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <p className="text-sm font-medium text-ink-subtle">Cantinhos Hub</p>
          <h2 className="mt-2 max-w-3xl">Nossa infraestrutura operacional interna.</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-muted">
            O Cantinhos Hub ajuda a equipe a organizar catálogo, postagens,
            links rastreáveis, cliques e informações disponíveis. É uma
            ferramenta interna de execução. Não é um produto vendido ao
            cliente, não substitui o CRM do contratante e não inclui
            integrações que ainda não foram homologadas.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('solucoes')}
            className="mt-10 inline-flex cursor-pointer items-center gap-2 text-base font-semibold text-plum-900 hover:text-violet-700"
          >
            Ver soluções para Imobiliárias e E-commerce
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <EvaluationForm />
    </main>
  );
}
