import { ArrowLeft, MessageCircle } from 'lucide-react';
import { EvaluationForm } from '../components/EvaluationForm';
import { PageRoute, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

interface ContactPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  selectedPainIds: string[];
}

export function ContactPage({ onNavigate, selectedPainIds }: ContactPageProps) {
  return (
    <main>
      <section className="border-b border-line bg-white tech-grid-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-violet-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para início
          </button>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-violet-600">
                Contato e diagnóstico comercial
              </p>
              <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-plum-900">
                Solicite a avaliação da sua operação digital.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Sem formulário longo nem compromisso imediato. Entendemos seu
                cenário atual e retornamos com uma proposta clara de escopo.
              </p>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Olá! Vim pela página de contato da OPERADigi e gostaria de avaliar a terceirização do meu marketing digital.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_whatsapp', { source: 'contact_page' })}
              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-white px-5 py-3 text-sm font-semibold text-plum-900 transition-colors hover:bg-canvas-soft"
            >
              <MessageCircle className="h-4 w-4 text-violet-600" aria-hidden="true" />
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <EvaluationForm
        selectedPainIds={selectedPainIds}
        defaultSegment="Imobiliária"
      />
    </main>
  );
}
