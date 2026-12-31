import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PageRoute } from '../data/siteData';
import { trackAssessmentClick } from '../utils/analytics';
import { OperaDigiLogo } from './OperaDigiLogo';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; match?: PageRoute[] }[] = [
  { label: 'Início', route: 'home' },
  {
    label: 'Soluções',
    route: 'solucoes',
    match: ['solucoes', 'imobiliarias', 'ecommerce'],
  },
  {
    label: 'Como trabalhamos',
    route: 'como-trabalhamos',
    match: ['como-trabalhamos', 'servicos', 'laboratorio'],
  },
  { label: 'Radar', route: 'radar' },
  { label: 'Sobre', route: 'sobre' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line/80 bg-white/95 backdrop-blur-md">
      <div className="site-container flex h-[72px] items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex shrink-0 items-center whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:rounded-md"
          aria-label="OPERADigi — Ir para página inicial"
        >
          <OperaDigiLogo variant="compact" className="h-9 w-auto max-w-[180px] sm:h-10 sm:max-w-[210px]" />
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Navegação principal"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.match
              ? item.match.includes(currentRoute)
              : currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route === 'home' ? '/' : `/${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[0.9375rem] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-plum-900'
                    : 'text-ink-muted hover:text-plum-900'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full transition-transform duration-150 ${
                    isActive
                      ? 'scale-x-100 bg-plum-900'
                      : 'scale-x-0 bg-violet-500/40'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              trackAssessmentClick('navbar');
              handleLinkClick('contato');
            }}
            className="btn-primary hidden lg:inline-flex"
          >
            Avaliar minha operação
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-line text-plum-900 transition-colors hover:bg-canvas-soft lg:hidden"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            aria-controls="menu-movel"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="menu-movel" className="border-t border-line bg-white px-5 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col" aria-label="Navegação móvel">
            {NAV_ITEMS.map((item) => {
              const isActive = item.match
                ? item.match.includes(currentRoute)
                : currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route === 'home' ? '/' : `/${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`border-b border-line/70 py-3.5 text-base font-medium transition-colors ${
                    isActive ? 'text-violet-600' : 'text-plum-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                trackAssessmentClick('navbar_mobile');
                handleLinkClick('contato');
              }}
              className="btn-primary mt-4 w-full"
            >
              Avaliar minha operação
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
