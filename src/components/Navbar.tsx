import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PageRoute } from '../data/siteData';
import { trackEvent } from '../utils/analytics';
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
    <header className="sticky top-0 z-40 w-full border-b border-line/80 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex shrink-0 items-center whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:rounded-md"
          aria-label="OPERADigi — Ir para página inicial"
        >
          <OperaDigiLogo variant="compact" className="h-9 w-auto sm:h-10" />
        </a>

        <nav
          className="hidden items-center gap-7 md:flex"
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
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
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
                      ? 'scale-x-100 bg-gold-500'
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
              trackEvent('click_primary_cta', { source: 'navbar' });
              handleLinkClick('contato');
            }}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-gold-500 px-5 py-2 text-sm font-bold text-plum-900 transition-colors duration-150 hover:bg-gold-400 md:inline-flex"
          >
            Avaliar minha operação
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-line text-plum-900 transition-colors hover:bg-canvas-soft md:hidden"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-white px-5 pb-5 pt-3 md:hidden">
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
                  className={`border-b border-line/70 py-3 text-base font-medium transition-colors ${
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
                trackEvent('click_primary_cta', { source: 'navbar_mobile' });
                handleLinkClick('contato');
              }}
              className="mt-4 w-full cursor-pointer whitespace-nowrap rounded-full bg-gold-500 px-4 py-3 text-sm font-bold text-plum-900 transition-colors hover:bg-gold-400"
            >
              Avaliar minha operação
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
