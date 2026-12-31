import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { PageRoute, ROUTE_SEO } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EcommercePage } from './pages/EcommercePage';
import { HomePage } from './pages/HomePage';
import { HowWeWorkPage } from './pages/HowWeWorkPage';
import { LabPage } from './pages/LabPage';
import { RadarPage } from './pages/RadarPage';
import { RealEstatePage } from './pages/RealEstatePage';
import { ServicesPage } from './pages/ServicesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { captureAttribution, trackEvent } from './utils/analytics';

function resolveRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/solucoes') return 'solucoes';
  if (clean === '/como-trabalhamos') return 'como-trabalhamos';
  if (clean === '/radar') return 'radar';
  if (clean === '/laboratorio') return 'laboratorio';
  if (clean === '/imobiliarias') return 'imobiliarias';
  if (clean === '/ecommerce') return 'ecommerce';
  if (clean === '/servicos') return 'servicos';
  if (clean === '/sobre') return 'sobre';
  if (clean === '/contato') return 'contato';
  return 'home';
}

const ROUTE_VIEW_EVENTS: Record<PageRoute, Parameters<typeof trackEvent>[0]> = {
  home: 'view_home',
  solucoes: 'view_solutions',
  'como-trabalhamos': 'view_services',
  radar: 'view_radar',
  laboratorio: 'view_lab',
  imobiliarias: 'view_real_estate',
  ecommerce: 'view_ecommerce',
  servicos: 'view_services',
  sobre: 'view_about',
  contato: 'view_contact',
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined'
      ? resolveRouteFromPath(window.location.pathname)
      : 'home',
  );
  const [selectedPainIds, setSelectedPainIds] = useState<string[]>([]);
  const [pendingArticleId, setPendingArticleId] = useState<string | null>(null);

  useEffect(() => {
    captureAttribution();
  }, []);

  useEffect(() => {
    const seo = ROUTE_SEO[route];
    document.title = seo.title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    const canonicalUrl = `${window.location.origin}${seo.path}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    updateMeta('meta[name="description"]', seo.description);
    updateMeta('meta[property="og:title"]', seo.title);
    updateMeta('meta[property="og:description"]', seo.description);
    updateMeta('meta[property="og:url"]', canonicalUrl);
    updateMeta('meta[name="twitter:title"]', seo.title);
    updateMeta('meta[name="twitter:description"]', seo.description);

    const existingLd = document.getElementById('operadigi-route-ld');
    if (existingLd) existingLd.remove();

    const graph: Record<string, unknown>[] = [];
    if (route !== 'home') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${window.location.origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: seo.breadcrumbName,
            item: canonicalUrl,
          },
        ],
      });
    }
    if (seo.serviceType) {
      graph.push({
        '@type': 'Service',
        name: seo.serviceType,
        provider: {
          '@type': 'Organization',
          name: 'OPERADigi',
        },
        areaServed: 'BR',
        description: seo.description,
      });
    }
    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = 'operadigi-route-ld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }

    trackEvent(ROUTE_VIEW_EVENTS[route], { title: seo.title });
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (nextRoute: PageRoute, hash?: string) => {
    const targetPath = ROUTE_SEO[nextRoute].path;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 50);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenArticle = (articleId: string) => {
    setPendingArticleId(articleId);
    handleNavigate('radar');
  };

  const handleTogglePain = (id: string) => {
    setSelectedPainIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="min-h-screen bg-white text-ink-main">
      <Navbar currentRoute={route} onNavigate={handleNavigate} />

      {route === 'home' && (
        <HomePage
          onNavigate={handleNavigate}
          onOpenArticle={handleOpenArticle}
          selectedPainIds={selectedPainIds}
          onTogglePain={handleTogglePain}
        />
      )}
      {route === 'solucoes' && <SolutionsPage onNavigate={handleNavigate} />}
      {route === 'como-trabalhamos' && (
        <HowWeWorkPage onNavigate={handleNavigate} />
      )}
      {route === 'radar' && (
        <RadarPage
          onNavigate={handleNavigate}
          initialArticleId={pendingArticleId}
          onClearInitialArticle={() => setPendingArticleId(null)}
        />
      )}
      {route === 'laboratorio' && <LabPage onNavigate={handleNavigate} />}
      {route === 'imobiliarias' && (
        <RealEstatePage onNavigate={handleNavigate} />
      )}
      {route === 'ecommerce' && <EcommercePage onNavigate={handleNavigate} />}
      {route === 'servicos' && <ServicesPage />}
      {route === 'sobre' && <AboutPage onNavigate={handleNavigate} />}
      {route === 'contato' && (
        <ContactPage
          onNavigate={handleNavigate}
          selectedPainIds={selectedPainIds}
        />
      )}

      <Footer onNavigate={handleNavigate} />
      <WhatsAppButton currentPage={ROUTE_SEO[route].breadcrumbName} />
    </div>
  );
}
