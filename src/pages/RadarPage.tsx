import { ArrowLeft, ArrowRight, Clock, Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { EditorialCover } from '../components/EditorialCover';
import {
  RADAR_ARTICLES,
  RADAR_CATEGORIES,
  RadarArticle,
  RadarCategory,
  RadarSegment,
} from '../data/editorialData';
import { PageRoute } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

interface RadarPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  initialArticleId?: string | null;
  onClearInitialArticle?: () => void;
}

export function RadarPage({
  onNavigate,
  initialArticleId,
  onClearInitialArticle,
}: RadarPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'Todos' | RadarCategory>('Todos');
  const [segmentFilter, setSegmentFilter] = useState<'Todos' | RadarSegment>('Todos');
  const editorialFilters = [
    'Todos',
    'Imobiliárias',
    'E-commerce',
    ...RADAR_CATEGORIES.filter((cat) => cat !== 'Todos'),
  ] as const;
  const [activeArticle, setActiveArticle] = useState<RadarArticle | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const scroll75FiredRef = useRef(false);

  useEffect(() => {
    if (initialArticleId) {
      const found = RADAR_ARTICLES.find((a) => a.id === initialArticleId);
      if (found) {
        setActiveArticle(found);
        trackEvent('read_article', { article_id: found.id, category: found.category });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      onClearInitialArticle?.();
    }
  }, [initialArticleId, onClearInitialArticle]);

  useEffect(() => {
    if (!activeArticle) {
      setReadProgress(0);
      scroll75FiredRef.current = false;
      return;
    }

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setReadProgress(pct);
      if (pct >= 75 && !scroll75FiredRef.current) {
        scroll75FiredRef.current = true;
        trackEvent('article_scroll_75', { article_id: activeArticle.id });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeArticle]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RADAR_ARTICLES.filter((article) => {
      const matchCat = categoryFilter === 'Todos' || article.category === categoryFilter;
      const matchSeg =
        segmentFilter === 'Todos' ||
        article.segment === 'Ambos' ||
        article.segment === segmentFilter;
      const matchQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchCat && matchSeg && matchQuery;
    });
  }, [searchQuery, categoryFilter, segmentFilter]);

  const openArticle = (article: RadarArticle) => {
    setActiveArticle(article);
    trackEvent('read_article', { article_id: article.id, category: article.category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeArticle) {
    const related = RADAR_ARTICLES.filter((a) =>
      activeArticle.relatedIds.includes(a.id),
    );
    return (
      <main className="bg-white">
        {/* Reading progress bar */}
        <div
          aria-hidden="true"
          className="fixed left-0 top-[70px] z-30 h-1 w-full bg-line/60"
        >
          <div
            className="h-full bg-violet-500 transition-[width] duration-100"
            style={{ width: `${readProgress}%` }}
          />
        </div>

        <article className="mx-auto max-w-[760px] px-5 py-12 sm:px-8 sm:py-16">
          <button
            type="button"
            onClick={() => {
              setActiveArticle(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-violet-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar ao Radar
          </button>

          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-ink-subtle">
            <span className="font-semibold text-violet-600">
              {activeArticle.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.segment}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.author}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {activeArticle.readMinutes} min de leitura
            </span>
          </div>
          <p className="mt-3 text-sm text-ink-subtle">
            Conteúdo ilustrativo. {activeArticle.sourcesNote} A data de
            publicação será exibida quando houver registro editorial verificável.
          </p>

          <h1 className="article-title-featured mt-4 max-w-none">
            {activeArticle.title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-ink-muted">
            {activeArticle.subtitle}
          </p>

          <div className="mt-8">
            <EditorialCover motif={activeArticle.coverMotif} alt={activeArticle.title} />
          </div>

          {/* Índice interno */}
          <nav
            aria-label="Neste artigo"
            className="mt-8 border-y border-line py-5 text-sm"
          >
            <p className="text-sm font-semibold text-ink-subtle">
              Neste guia editorial
            </p>
            <ol className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-plum-900">
              <li>
                <a href="#o-que-aconteceu" className="hover:text-violet-600">
                  1. O que aconteceu?
                </a>
              </li>
              <li>
                <a href="#o-que-revela" className="hover:text-violet-600">
                  2. O que isso revela?
                </a>
              </li>
              <li>
                <a href="#por-que-importa" className="hover:text-violet-600">
                  3. Por que importa?
                </a>
              </li>
              <li>
                <a href="#como-aplicar" className="hover:text-violet-600">
                  4. Como aplicar?
                </a>
              </li>
            </ol>
          </nav>

          {/* Conteúdo confortável 17–18px */}
          <div className="mt-10 space-y-10 text-[17px] leading-[1.72] text-ink-main">
            <section id="o-que-aconteceu" className="scroll-mt-24 space-y-4">
              <h2>
                1. O que aconteceu?
              </h2>
              {activeArticle.whatHappened.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>

            <section id="o-que-revela" className="scroll-mt-24 space-y-4">
              <h2>2. O que isso revela?</h2>
              <p>{activeArticle.whyItMatters[0]}</p>
            </section>

            <section id="por-que-importa" className="scroll-mt-24 space-y-4">
              <h2>3. Por que importa?</h2>
              {activeArticle.whyItMatters.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>

            <section id="como-aplicar" className="scroll-mt-24 space-y-5">
              <h2>
                4. Como aplicar?
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-iris-50/70 p-5 text-base leading-relaxed">
                  <p className="text-sm font-semibold text-violet-700">
                    Na imobiliária
                  </p>
                  <p className="mt-2 text-plum-900">
                    {activeArticle.howToApply.imobiliaria}
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-canvas-soft p-5 text-base leading-relaxed">
                  <p className="text-sm font-semibold text-ink-subtle">
                    No e-commerce
                  </p>
                  <p className="mt-2 text-plum-900">
                    {activeArticle.howToApply.ecommerce}
                  </p>
                </div>
              </div>
            </section>

            <div className="border-t border-line pt-8">
              <p className="text-sm font-medium text-ink-subtle">
                Síntese prática
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-plum-900">
                {activeArticle.takeaway}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      activeArticle.segment === 'Imobiliárias'
                        ? 'imobiliarias'
                        : activeArticle.segment === 'E-commerce'
                          ? 'ecommerce'
                          : 'como-trabalhamos',
                    )
                  }
                  className="btn-secondary"
                >
                  {activeArticle.segment === 'Imobiliárias'
                    ? 'Ver a jornada para imobiliárias'
                    : activeArticle.segment === 'E-commerce'
                      ? 'Ver a jornada para e-commerce'
                      : 'Ver como a operação é conduzida'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contato')}
                  className="btn-primary"
                >
                  Avaliar minha operação
                </button>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-line pt-10">
              <h2 className="font-display text-xl font-bold text-plum-900">
                Continue explorando no Radar
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openArticle(item)}
                    className="group cursor-pointer rounded-2xl border border-line bg-canvas-soft p-5 text-left transition-colors hover:border-violet-500/40"
                  >
                    <span className="text-sm font-semibold text-violet-600">
                      {item.category}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-plum-900 group-hover:text-violet-600">
                      {item.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink-subtle">
                      Ler análise · {item.readMinutes} min
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
    );
  }

  return (
    <main>
      <section className="border-b border-line bg-white py-16 sm:py-24">
        <div className="site-container">
          <p className="text-sm font-medium text-violet-600">
            Radar OPERADigi · Revista editorial
          </p>
          <h1 className="mt-3 max-w-3xl">
            O marketing está acontecendo. Vamos entender o que está funcionando.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Campanhas, criatividade, comportamento, reputação e inteligência de
            dados — sempre respondendo o que aconteceu, por que importa e como
            aplicar em imobiliárias e e-commerce. As análises são observações
            editoriais da OPERADigi. Quando houver dado público, a fonte será
            identificada no próprio texto.
          </p>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar assunto no Radar..."
                className="w-full rounded-full border border-line-strong bg-white py-3 pl-10 pr-4 text-base text-plum-900 placeholder:text-ink-subtle focus:border-violet-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {editorialFilters.map((filter) => {
              const isSegment = filter === 'Imobiliárias' || filter === 'E-commerce';
              const isActive = isSegment
                ? segmentFilter === filter && categoryFilter === 'Todos'
                : filter === 'Todos'
                  ? categoryFilter === 'Todos' && segmentFilter === 'Todos'
                  : categoryFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    if (filter === 'Todos') {
                      setCategoryFilter('Todos');
                      setSegmentFilter('Todos');
                      return;
                    }
                    if (filter === 'Imobiliárias' || filter === 'E-commerce') {
                      setSegmentFilter(filter);
                      setCategoryFilter('Todos');
                      return;
                    }
                    setCategoryFilter(filter);
                    setSegmentFilter('Todos');
                  }}
                  className={`min-h-11 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-plum-900 text-white'
                      : 'bg-canvas-soft text-ink-muted hover:text-plum-900'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-16 sm:py-20">
        <div className="site-container">
          {filteredArticles.length === 0 ? (
            <div className="rounded-3xl border border-line bg-canvas-soft p-10 text-center">
              <p className="font-display text-lg font-bold text-plum-900">
                Nenhuma análise encontrada para esse filtro.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('Todos');
                  setSegmentFilter('Todos');
                }}
                className="mt-4 cursor-pointer text-sm font-semibold text-violet-700 hover:underline"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {(() => {
                const showFeatured =
                  !searchQuery.trim() &&
                  categoryFilter === 'Todos' &&
                  segmentFilter === 'Todos';
                const featured = showFeatured ? filteredArticles[0] : null;
                const rest = featured
                  ? filteredArticles.slice(1)
                  : filteredArticles;

                return (
                  <>
                    {featured && (
                      <article className="grid gap-8 border-b border-line pb-12 lg:grid-cols-12 lg:items-center">
                        <button
                          type="button"
                          onClick={() => openArticle(featured)}
                          className="block w-full cursor-pointer text-left lg:col-span-7"
                        >
                          <EditorialCover
                            motif={featured.coverMotif}
                            alt={featured.title}
                            aspectClass="aspect-[16/9]"
                          />
                        </button>
                        <div className="lg:col-span-5">
                          <p className="text-sm font-semibold text-violet-600">
                            Matéria em destaque · {featured.category}
                          </p>
                          <h2 className="article-title-featured mt-2 max-w-xl">
                            <button
                              type="button"
                              onClick={() => openArticle(featured)}
                              className="cursor-pointer text-left hover:text-violet-600"
                            >
                              {featured.title}
                            </button>
                          </h2>
                          <p className="mt-3 text-base leading-relaxed text-ink-muted">
                            {featured.subtitle}
                          </p>
                          <p className="mt-3 text-sm text-ink-muted">
                            {featured.segment} · {featured.readMinutes} min
                          </p>
                          <button
                            type="button"
                            onClick={() => openArticle(featured)}
                            className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-base font-semibold text-violet-700 hover:text-plum-900"
                          >
                            Ler análise completa
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    )}

                    <div className="grid gap-10 md:grid-cols-2">
                      {rest.map((article, index) => {
                        const isLastOdd =
                          rest.length % 2 === 1 && index === rest.length - 1;
                        return (
                          <article
                            key={article.id}
                            className={`group ${
                              isLastOdd
                                ? 'grid gap-6 border-t border-line pt-8 md:col-span-2 md:grid-cols-12 md:items-center'
                                : 'flex flex-col'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => openArticle(article)}
                              className={`block w-full cursor-pointer text-left ${
                                isLastOdd ? 'md:col-span-6' : ''
                              }`}
                            >
                              <EditorialCover
                                motif={article.coverMotif}
                                alt={article.title}
                                aspectClass={isLastOdd ? 'aspect-[16/9]' : 'aspect-[16/10]'}
                              />
                            </button>
                            <div className={isLastOdd ? 'md:col-span-6' : ''}>
                              <div className={`${isLastOdd ? '' : 'mt-4'} flex flex-wrap items-center gap-2 text-sm text-ink-muted`}>
                                <span className="font-semibold text-violet-600">
                                  {article.category}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{article.readMinutes} min</span>
                              </div>
                              <h2 className="article-title-secondary mt-2 max-w-none">
                                <button
                                  type="button"
                                  onClick={() => openArticle(article)}
                                  className="cursor-pointer text-left transition-colors group-hover:text-violet-600"
                                >
                                  {article.title}
                                </button>
                              </h2>
                              <p className="mt-2 text-base leading-relaxed text-ink-muted">
                                {article.subtitle}
                              </p>
                              <button
                                type="button"
                                onClick={() => openArticle(article)}
                                className="mt-3 inline-flex w-fit cursor-pointer items-center gap-1.5 text-base font-semibold text-plum-900 transition-colors hover:text-violet-600"
                              >
                                Ler análise completa
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      </section>

      <section className="bg-canvas-soft py-12">
        <div className="site-container">
          <p className="max-w-2xl text-base leading-relaxed text-ink-muted">
            Ferramentas práticas e trilhas de aprendizagem estão no Laboratório.
            O progresso das trilhas fica salvo neste navegador.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('laboratorio')}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-base font-semibold text-plum-900 hover:text-violet-700"
          >
            Abrir o Laboratório
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}
