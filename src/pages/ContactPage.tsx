import { ArrowLeft, MessageCircle } from 'lucide-react';
import { EvaluationForm } from '../components/EvaluationForm';
import { PageRoute, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/siteData';
import { trackWhatsAppClick } from '../utils/analytics';

interface ContactPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <main>
      <section className="border-b border-line bg-white py-14 sm:py-20">
        <div className="site-container">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-base font-medium text-ink-muted hover:text-violet-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para início
          </button>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-violet-600">
                Contato e diagnóstico comercial
              </p>
              <h1 className="mt-2">
                Avalie o que sua empresa precisa terceirizar no marketing.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                Conte o cenário atual. Depois do envio, você encaminha o resumo
                pelo WhatsApp ou e-mail. O próximo passo é uma conversa de
                diagnóstico, sem prazo de resposta pré-definido neste site.
              </p>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Olá! Vim pela página de contato da OPERADigi e gostaria de avaliar a terceirização do meu marketing digital.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('contact_page')}
              className="btn-secondary w-fit shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-violet-600" aria-hidden="true" />
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <EvaluationForm
        heading="Vamos entender o que sua empresa precisa organizar no marketing?"
        subheading="Conte o cenário atual. Depois de preparar o resumo, você encaminha pelo WhatsApp ou e-mail. O site não confirma recebimento antes desse envio."
      />
    </main>
  );
}
