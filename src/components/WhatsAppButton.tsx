import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

interface WhatsAppButtonProps {
  currentPage: string;
}

export function WhatsAppButton({ currentPage }: WhatsAppButtonProps) {
  const message = encodeURIComponent(
    `Olá! Vim pelo site da OPERADigi (${currentPage}) e gostaria de solicitar uma avaliação da minha operação digital.`,
  );

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('click_whatsapp', { source: 'floating_button', page: currentPage })}
      aria-label="Conversar pelo WhatsApp com a OPERADigi"
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-plum-900 px-4 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(33,23,53,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-600 focus-visible:outline-gold-500"
    >
      <MessageCircle className="h-5 w-5 text-gold-500" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
