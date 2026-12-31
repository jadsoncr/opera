import { OperationBoard } from './editorial/EditorialVisuals';

export function HeroOperationPreview() {
  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-line bg-canvas-soft">
        <OperationBoard />
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-ink-muted">
        Planejamento, calendário e execução da operação. Demonstração ilustrativa, sem representar cliente real.
      </figcaption>
    </figure>
  );
}
