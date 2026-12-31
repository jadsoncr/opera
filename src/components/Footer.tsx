import { PageRoute, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/siteData';
import { trackWhatsAppClick } from '../utils/analytics';
import { OperaDigiLogo } from './OperaDigiLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (route: PageRoute) => (e: { preventDefault: () => void }) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-line bg-canvas-soft">
      <div className="site-container py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={go('home')}
              className="inline-block"
              aria-label="OPERADigi"
            >
              <OperaDigiLogo variant="full" className="h-auto w-52 sm:w-64" />
            </a>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-muted">
              Operações de Marketing Digital. Sua operação de marketing,
              gerenciada com inteligência.
            </p>
            <p className="mt-3 max-w-sm text-base font-medium text-plum-900">
              Sua operação digital. Nossa execução.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-base font-semibold text-plum-900">Navegação</h2>
            <ul className="mt-4 space-y-3 text-base text-ink-muted">
              <li>
                <a href="/" onClick={go('home')} className="transition-colors hover:text-plum-900">
                  Início
                </a>
              </li>
              <li>
                <a href="/solucoes" onClick={go('solucoes')} className="transition-colors hover:text-plum-900">
                  Soluções
                </a>
              </li>
              <li>
                <a href="/como-trabalhamos" onClick={go('como-trabalhamos')} className="transition-colors hover:text-plum-900">
                  Como trabalhamos
                </a>
              </li>
              <li>
                <a href="/radar" onClick={go('radar')} className="transition-colors hover:text-plum-900">
                  Radar
                </a>
              </li>
              <li>
                <a href="/sobre" onClick={go('sobre')} className="transition-colors hover:text-plum-900">
                  Sobre
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-base font-semibold text-plum-900">Segmentos e contato</h2>
            <ul className="mt-4 space-y-3 text-base text-ink-muted">
              <li>
                <a href="/imobiliarias" onClick={go('imobiliarias')} className="transition-colors hover:text-plum-900">
                  Marketing para Imobiliárias
                </a>
              </li>
              <li>
                <a href="/ecommerce" onClick={go('ecommerce')} className="transition-colors hover:text-plum-900">
                  Marketing para E-commerce
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Olá! Vim pelo site da OPERADigi e gostaria de avaliar minha operação.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('footer')}
                  className="transition-colors hover:text-plum-900"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href="/contato"
                  onClick={go('contato')}
                  className="font-semibold text-plum-900 transition-colors hover:text-violet-700"
                >
                  Avaliar minha operação
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} OPERADigi · Operações de Marketing Digital.</p>
          <p className="font-medium text-plum-900">Sua operação digital. Nossa execução.</p>
        </div>
      </div>
    </footer>
  );
}
