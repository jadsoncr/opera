import { ArrowRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { KNOWLEDGE_ARTICLES, PageRoute } from '../data/siteData';

interface KnowledgeSectionProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function KnowledgeSection({ onNavigate }: KnowledgeSectionProps) {
  const [activeId, setActiveId] = useState<string>(KNOWLEDGE_ARTICLES[0].id);
  const activeArticle =
    KNOWLEDGE_ARTICLES.find((a) => a.id === activeId) ?? KNOWLEDGE_ARTICLES[0];

  return (
    <section
      id="conhecimento"
      className="scroll-mt-20 border-b border-line bg-canvas-soft py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-violet-600">
            Área de conhecimento
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl">
            Respostas diretas para as dúvidas de quem decide.
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Conteúdos objetivos sobre terceirização de marketing, imobiliárias,
            e-commerce, automações e mensuração de desempenho.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white lg:col-span-5">
            {KNOWLEDGE_ARTICLES.map((article) => {
              const isActive = article.id === activeId;
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setActiveId(article.id)}
                  className={`flex w-full cursor-pointer items-start gap-3 px-5 py-4 text-left transition-colors ${
                    isActive
                      ? 'bg-iris-50 text-plum-900'
                      : 'text-ink-muted hover:bg-canvas-soft hover:text-plum-900'
                  }`}
                >
                  <BookOpen
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isActive ? 'text-violet-600' : 'text-ink-subtle'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold leading-snug">
                    {article.title}
                  </span>
                </button>
              );
            })}
          </div>

          <article
            key={activeArticle.id}
            className="fluid-enter rounded-3xl border border-line bg-white p-7 sm:p-9 lg:col-span-7"
          >
            <p className="text-xs font-semibold text-violet-600">
              Guia prático OPERADigi
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-plum-900 sm:text-3xl">
              {activeArticle.title}
            </h3>
            <p className="mt-3 text-sm font-medium text-ink-subtle">
              {activeArticle.summary}
            </p>

            <div className="mt-6 space-y-4 border-t border-line pt-6 text-base leading-relaxed text-ink-muted">
              {activeArticle.content.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate(activeArticle.targetRoute)}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-plum-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-600"
            >
              {activeArticle.targetLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
