import { RadarArticle } from '../data/editorialData';
import {
  AnalyticsBoard,
  CampaignBoard,
  CommentsBoard,
  ContentBoard,
  EcommerceSegmentBoard,
  LinksFlowBoard,
  RealEstateSegmentPhoto,
  RealEstateWeekBoard,
} from './editorial/EditorialVisuals';

export type CoverVariant =
  | 'default'
  | 'segment-realestate'
  | 'segment-ecommerce';

interface EditorialCoverProps {
  motif: RadarArticle['coverMotif'];
  alt?: string;
  aspectClass?: string;
  roundedClass?: string;
  className?: string;
  variant?: CoverVariant;
}

function CoverBody({
  motif,
  variant,
}: {
  motif: RadarArticle['coverMotif'];
  variant: CoverVariant;
}) {
  if (variant === 'segment-realestate') return <RealEstateSegmentPhoto />;
  if (variant === 'segment-ecommerce') return <EcommerceSegmentBoard />;

  switch (motif) {
    case 'waves':
      return <CampaignBoard />;
    case 'grid':
      return <ContentBoard />;
    case 'dialogue':
      return <CommentsBoard />;
    case 'bars':
      return <AnalyticsBoard />;
    case 'compass':
      return <RealEstateWeekBoard />;
    case 'layers':
      return <LinksFlowBoard />;
    default:
      return <CampaignBoard />;
  }
}

function coverChrome(
  motif: RadarArticle['coverMotif'],
  variant: CoverVariant,
  roundedClass: string,
) {
  if (variant === 'segment-realestate') {
    return `${roundedClass} bg-canvas-soft`;
  }
  if (variant === 'segment-ecommerce') {
    return `${roundedClass} border border-line bg-white`;
  }

  switch (motif) {
    case 'waves':
      return 'rounded-xl border border-line bg-white';
    case 'grid':
      return 'rounded-none bg-white';
    case 'dialogue':
      return 'rounded-none bg-canvas-soft';
    case 'bars':
      return 'rounded-none border-y border-line bg-white';
    case 'compass':
      return 'rounded-xl overflow-hidden bg-white';
    case 'layers':
      return 'rounded-none border-y border-line bg-white';
    default:
      return `${roundedClass} bg-canvas-soft`;
  }
}

export function EditorialCover({
  motif,
  alt,
  aspectClass = 'aspect-[16/10]',
  roundedClass = 'rounded-2xl',
  className = '',
  variant = 'default',
}: EditorialCoverProps) {
  return (
    <div
      className={`relative min-h-[18rem] w-full overflow-hidden ${coverChrome(motif, variant, roundedClass)} md:min-h-0 ${aspectClass} max-md:aspect-auto ${className}`}
      aria-label={alt}
    >
      <CoverBody motif={motif} variant={variant} />
    </div>
  );
}
