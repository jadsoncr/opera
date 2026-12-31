import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { LEARNING_TRAILS } from '../data/editorialData';
import { PageRoute } from '../data/siteData';

const TRAIL_STORAGE_KEY = 'operadigi_trails_progress_v1';

interface LearningTrailsProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function LearningTrails({ onNavigate }: LearningTrailsProps) {
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(TRAIL_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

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

  return (
    <div>
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-violet-600">Trilhas de aprendizagem</p>
        <h2 className="mt-2">Aprenda em sequência.</h2>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Seu progresso fica salvo neste navegador. Não há sincronização entre
          dispositivos nem conta de usuário.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {LEARNING_TRAILS.map((trail) => {
          const doneCount = trail.lessons.filter(
            (_, i) => completedLessons[`${trail.id}-${i}`],
          ).length;
          return (
            <article key={trail.id} className="flex flex-col justify-between border-t border-line pt-6">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-violet-600">{trail.number}</span>
                  <span className="text-ink-muted tabular-nums">
                    {doneCount}/{trail.lessons.length} concluídas
                  </span>
                </div>
                <h3 className="mt-3">{trail.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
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
                          className="flex w-full cursor-pointer items-start gap-2.5 text-left text-base"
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
                          <span className={done ? 'text-ink-muted line-through' : 'text-plum-900'}>
                            {lesson}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-5 rounded-xl bg-canvas-soft p-4 text-base leading-relaxed text-ink-muted">
                  <span className="font-semibold text-plum-900">Exercício prático:</span>{' '}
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
  );
}
