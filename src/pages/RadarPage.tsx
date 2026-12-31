import { ArrowLeft, ArrowRight, Check, Clock, Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { EditorialCover } from '../components/EditorialCover';
import {
  LEARNING_TRAILS,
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

const TRAIL_STORAGE_KEY = 'operadigi_trails_progress_v1';

export function RadarPage({
  onNavigate,
  initialArticleId,
  onClearInitialArticle,
}: RadarPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'Todos' | RadarCategory>('Todos');
  const [segmentFilter, setSegmentFilter] = useState<'Todos' | RadarSegment>('Todos');
  const [activeArticle, setActiveArticle] = useState<RadarArticle | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const scroll75FiredRef = useRef(false);

  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(TRAIL_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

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

  const toggleLesson = (key: string) => {
    setCompletedLessons((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        window.localStorage.setItem(TRAIL_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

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

          <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
            <span className="font-semibold text-violet-600">
              {activeArticle.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.segment}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {activeArticle.readMinutes} min de leitura
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-bold leading-[1.12] tracking-tight text-plum-900">
            {activeArticle.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {activeArticle.subtitle}
          </p>

          <div className="mt-8">
            <EditorialCover motif={activeArticle.coverMotif} alt={activeArticle.title} />
          </div>

          {/* Índice interno */}
          <nav
            aria-label="Neste artigo"
            className="mt-8 rounded-2xl border border-line bg-canvas-soft p-5 text-sm"
          >
            <p className="text-xs font-semibold text-ink-subtle">
              Neste guia editorial
            </p>
            <ol className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-plum-900">
              <li>
                <a href="#o-que-aconteceu" className="hover:text-violet-600">
                  1. O que aconteceu?
                </a>
              </li>
              <li>
                <a href="#por-que-importa" className="hover:text-violet-600">
                  2. Por que importa para os negócios?
                </a>
              </li>
              <li>
                <a href="#como-aplicar" className="hover:text-violet-600">
                  3. Como aplicar na prática?
                </a>
              </li>
            </ol>
          </nav>

          {/* Conteúdo confortável 17–18px */}
          <div className="mt-10 space-y-10 text-[17px] leading-[1.72] text-ink-main">
            <section id="o-que-aconteceu" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-2xl font-bold text-plum-900">
                1. O que aconteceu?
              </h2>
              {activeArticle.whatHappened.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>

            <section id="por-que-importa" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-2xl font-bold text-plum-900">
                2. Por que isso é importante para os negócios?
              </h2>
              {activeArticle.whyItMatters.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>

            <section id="como-aplicar" className="scroll-mt-24 space-y-5">
              <h2 className="font-display text-2xl font-bold text-plum-900">
                3. Como aplicar em uma imobiliária ou e-commerce?
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-iris-50/70 p-5 text-[15px] leading-relaxed">
                  <p className="text-xs font-semibold text-violet-700">
                    Na imobiliária
                  </p>
                  <p className="mt-2 text-plum-900">
                    {activeArticle.howToApply.imobiliaria}
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-canvas-soft p-5 text-[15px] leading-relaxed">
                  <p className="text-xs font-semibold text-ink-subtle">
                    No e-commerce
                  </p>
                  <p className="mt-2 text-plum-900">
                    {activeArticle.howToApply.ecommerce}
                  </p>
                </div>
              </div>
            </section>

            <div className="rounded-3xl bg-plum-900 p-7 text-white">
              <p className="text-xs font-semibold text-gold-500">
                Síntese prática
              </p>
              <p className="mt-2 font-display text-xl font-bold">
                {activeArticle.takeaway}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('laboratorio')}
                  className="cursor-pointer rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-plum-900 hover:bg-gold-400"
                >
                  Testar no Laboratório
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contato')}
                  className="cursor-pointer rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Conversar sobre minha operação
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
                    <span className="text-xs font-semibold text-violet-600">
                      {item.category}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-plum-900 group-hover:text-violet-600">
                      {item.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-ink-subtle">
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
      <section className="border-b border-line bg-white tech-grid-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-medium text-violet-600">
            Radar OPERADigi · Revista editorial
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.1rem,4.1vw,3.45rem)] font-bold leading-[1.08] tracking-tight text-plum-900">
            O marketing está acontecendo. Vamos entender o que está funcionando.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Campanhas, criatividade, comportamento, reputação e inteligência de
            dados — sempre respondendo o que aconteceu, por que importa e como
            aplicar em imobiliárias e e-commerce.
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
                className="w-full rounded-full border border-line-strong bg-white py-2.5 pl-10 pr-4 text-sm text-plum-900 placeholder:text-ink-subtle/70 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['Todos', 'Imobiliárias', 'E-commerce'] as const).map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => setSegmentFilter(seg)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    segmentFilter === seg
                      ? 'bg-plum-900 text-white'
                      : 'border border-line bg-white text-ink-muted hover:text-plum-900'
                  }`}
                >
                  {seg}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {RADAR_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  categoryFilter === cat
                    ? 'bg-violet-600 text-white'
                    : 'bg-canvas-soft text-ink-muted hover:bg-iris-100 hover:text-plum-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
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
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => openArticle(article)}
                      className="block w-full cursor-pointer text-left"
                    >
                      <EditorialCover
                        motif={article.coverMotif}
                        alt={article.title}
                        className="transition-transform duration-200 group-hover:-translate-y-1"
                      />
                    </button>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                      <span className="font-semibold text-violet-600">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readMinutes} min</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-bold leading-snug text-plum-900">
                      <button
                        type="button"
                        onClick={() => openArticle(article)}
                        className="cursor-pointer text-left transition-colors group-hover:text-violet-600"
                      >
                        {article.title}
                      </button>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {article.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openArticle(article)}
                    className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-semibold text-plum-900 transition-colors hover:text-violet-600"
                  >
                    Ler análise completa
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trilhas de aprendizagem */}
      <section className="bg-canvas-soft py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-600">
              Trilhas de aprendizagem
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-plum-900 sm:text-4xl">
              Aprenda em sequência e salve seu progresso.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {LEARNING_TRAILS.map((trail) => {
              const doneCount = trail.lessons.filter(
                (_, i) => completedLessons[`${trail.id}-${i}`],
              ).length;
              return (
                <article
                  key={trail.id}
                  className="flex flex-col justify-between rounded-3xl border border-line bg-white p-7"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-violet-600">
                        {trail.number}
                      </span>
                      <span className="font-mono text-ink-subtle tabular-nums">
                        {doneCount}/{trail.lessons.length} concluídas
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-plum-900">
                      {trail.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted">
                      {trail.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                      {trail.lessons.map((lesson, idx) => {
                        const key = `${trail.id}-${idx}`;
                        const done = Boolean(completedLessons[key]);
                        return (
                          <li key={lesson}>
                            <button
                              type="button"
                              onClick={() => toggleLesson(key)}
                              className="flex w-full cursor-pointer items-start gap-2.5 text-left text-sm"
                            >
                              <span
                                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                  done
                                    ? 'border-violet-600 bg-violet-600 text-white'
                                    : 'border-line-strong bg-white'
                                }`}
                              >
                                {done && <Check className="h-3 w-3" />}
                              </span>
                              <span
                                className={
                                  done
                                    ? 'text-ink-subtle line-through'
                                    : 'text-plum-900'
                                }
                              >
                                {lesson}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    <p className="mt-5 rounded-2xl bg-canvas-soft p-3.5 text-xs leading-relaxed text-ink-muted">
                      <span className="font-semibold text-plum-900">
                        Exercício prático:
                      </span>{' '}
                      {trail.exercise}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(trail.ctaRoute)}
                    className="mt-6 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-plum-900"
                  >
                    {trail.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
