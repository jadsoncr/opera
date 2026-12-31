import { ArrowRight } from 'lucide-react';
import { EvaluationForm } from '../components/EvaluationForm';
import { OperaDigiLogo } from '../components/OperaDigiLogo';
import { PageRoute } from '../data/siteData';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main>
      <section className="border-b border-line bg-white tech-grid-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-violet-600">
                Sobre a OPERADigi
              </p>
              <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-plum-900">
                Uma empresa especializada em assumir operações de marketing digital.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                A OPERADigi nasceu para ajudar empresas a organizar e executar
                melhor suas atividades de marketing.
              </p>
            </div>
            <div className="flex justify-start lg:col-span-5 lg:justify-end">
              <div className="rounded-3xl border border-line bg-white p-7 shadow-[0_20px_50px_-30px_rgba(33,23,53,0.18)]">
                <OperaDigiLogo variant="full" className="h-auto w-72 sm:w-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="space-y-6 text-base leading-relaxed text-ink-muted sm:text-lg">
            <p>
              Acreditamos que uma presença digital consistente depende de mais
              do que boas ideias. Exige planejamento, criatividade, processos,
              profissionais e acompanhamento.
            </p>
            <p>
              Por isso, combinamos consultoria, produção, distribuição,
              automação e inteligência de dados em operações terceirizadas.
            </p>
            <p>
              Nosso trabalho é assumir atividades que consomem tempo e exigem
              competências especializadas, permitindo que o cliente concentre
              seus esforços na gestão do negócio.
            </p>
            <p className="border-t border-line pt-6 font-display text-2xl font-bold text-plum-900 sm:text-3xl">
              Você cuida do seu negócio. A OPERADigi assume seu marketing.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-plum-900 sm:text-3xl">
            O que não somos — e por que isso gera clareza
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-line bg-white p-6">
              <h3 className="font-display text-lg font-bold text-plum-900">
                Não somos um SaaS
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Não vendemos licenças de software. O Cantinhos Hub apoia nossa
                execução interna, enquanto o cliente recebe o trabalho pronto.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6">
              <h3 className="font-display text-lg font-bold text-plum-900">
                Não somos fábrica de posts avulsos
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Cada conteúdo nasce de diagnóstico, personas, pesquisa de
                objeções, links rastreáveis e leitura de indicadores.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6">
              <h3 className="font-display text-lg font-bold text-plum-900">
                Não inventamos promessas
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Não exibimos clientes fictícios, certificações inventadas nem
                promessas de vendas garantidas.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('imobiliarias')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-plum-900 transition-colors hover:bg-gold-400"
            >
              Solução para imobiliárias
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ecommerce')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-plum-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-600"
            >
              Solução para e-commerce
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <EvaluationForm defaultSegment="Imobiliária" />
    </main>
  );
}
