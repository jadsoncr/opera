import { EvaluationForm } from '../components/EvaluationForm';
import { ServiceFronts } from '../components/ServiceFronts';
import { COMMERCIAL_MODEL } from '../data/siteData';

export function ServicesPage() {
  return (
    <main>
      <section className="border-b border-line bg-white py-14 sm:py-20">
        <div className="site-container">
          <p className="text-sm font-medium text-ink-subtle">
            Serviços e modelo de operação
          </p>
          <h1 className="mt-3 max-w-3xl">
            Quatro competências para assumir sua operação com escopo claro.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Cada contrato define implantação, mensalidade, entregáveis e
            responsabilidades. O site não publica preços nem volumes inventados.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft section-space">
        <div className="site-container">
          <h2>O que fazemos</h2>
          <div className="mt-10">
            <ServiceFronts />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white section-space">
        <div className="site-container">
          <h2>Como funciona o modelo comercial</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {COMMERCIAL_MODEL.map((stage) => (
              <div key={stage.title} className="border-t border-line pt-6">
                <h3>{stage.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-ink-muted">
            Verba de anúncios, ferramentas externas e serviços de terceiros são
            tratados separadamente, conforme o contrato.
          </p>
        </div>
      </section>

      <EvaluationForm />
    </main>
  );
}
