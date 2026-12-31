import { PageRoute, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/siteData';
import { OperaDigiLogo } from './OperaDigiLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-line bg-canvas-soft">
      <div className="h-1 w-full brand-capsule-bar opacity-85" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block transition-opacity hover:opacity-90"
              aria-label="OPERADigi"
            >
              <OperaDigiLogo variant="full" className="h-auto w-60 sm:w-64" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              Marketing que entende o cliente. Dados que orientam a evolução.
              Comunicação, relacionamento e inteligência para fortalecer sua
              reputação e valor por cliente.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-plum-900">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <a
                  href="/solucoes"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('solucoes');
                  }}
                  className="transition-colors hover:text-violet-600"
                >
                  Soluções
                </a>
              </li>
              <li>
                <a
                  href="/como-trabalhamos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('como-trabalhamos');
                  }}
                  className="transition-colors hover:text-violet-600"
                >
                  Como trabalhamos
                </a>
              </li>
              <li>
                <a
                  href="/radar"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('radar');
                  }}
                  className="transition-colors hover:text-violet-600"
                >
                  Radar OPERADigi
                </a>
              </li>
              <li>
                <a
                  href="/laboratorio"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('laboratorio');
                  }}
                  className="transition-colors hover:text-violet-600"
                >
                  Laboratório (ferramentas)
                </a>
              </li>
              <li>
                <a
                  href="/sobre"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('sobre');
                  }}
                  className="transition-colors hover:text-violet-600"
                >
                  Sobre
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-plum-900">
              Verticais e contato
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <a
                  href="/imobiliarias"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('imobiliarias');
                  }}
                  className="transition-colors hover:text-violet-600"
                >
                  Marketing para Imobiliárias
                </a>
              </li>
              <li>
                <a
                  href="/ecommerce"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('ecommerce');
                  }}
                  className="transition-colors hover:text-violet-600"
                >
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
                  className="text-ink-muted transition-colors hover:text-violet-600"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href="/contato"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contato');
                  }}
                  className="font-semibold text-plum-900 transition-colors hover:text-violet-600"
                >
                  Avaliar minha operação
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} OPERADigi · Operações de Marketing Digital.</p>
          <p className="font-medium text-plum-900">
            Sua operação digital. Nossa execução.
          </p>
        </div>
      </div>
    </footer>
  );
}
