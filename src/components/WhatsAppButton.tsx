import { MessageCircle } from 'lucide-react';
import { PageRoute, WHATSAPP_NUMBER } from '../data/siteData';
import { trackWhatsAppClick } from '../utils/analytics';

interface WhatsAppButtonProps {
  currentPage: string;
  currentRoute: PageRoute;
}

function contextualMessage(route: PageRoute, currentPage: string): string {
  if (route === 'imobiliarias') {
    return 'Olá! Vim pela página de imobiliárias da OPERADigi e gostaria de avaliar a operação de marketing da minha imobiliária.';
  }
  if (route === 'ecommerce') {
    return 'Olá! Vim pela página de e-commerce da OPERADigi e gostaria de avaliar minha operação digital.';
  }
  return `Olá! Vim pelo site da OPERADigi (${currentPage}) e gostaria de solicitar uma avaliação da minha operação digital.`;
}

export function WhatsAppButton({ currentPage, currentRoute }: WhatsAppButtonProps) {
  const message = encodeURIComponent(contextualMessage(currentRoute, currentPage));

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick('floating_button', { page: currentPage })}
      aria-label="Conversar pelo WhatsApp com a OPERADigi"
      className="fixed bottom-4 right-4 z-30 inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-plum-900 px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-plum-800 sm:bottom-5 sm:right-5"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
