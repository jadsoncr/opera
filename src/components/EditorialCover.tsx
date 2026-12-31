import { RadarArticle } from '../data/editorialData';

interface EditorialCoverProps {
  motif: RadarArticle['coverMotif'];
  className?: string;
}

export function EditorialCover({ motif, className = '' }: EditorialCoverProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#211735] ${className}`}
    >
      {motif === 'waves' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="200" fill="#211735" />
          <path d="M-20 140 C60 80, 140 190, 240 100 C290 55, 320 90, 350 60 L350 220 L-20 220 Z" fill="#8B5CF6" opacity="0.45" />
          <path d="M-20 165 C70 115, 160 200, 260 128 C300 98, 325 110, 350 96 L350 220 L-20 220 Z" fill="#F1BE3B" opacity="0.92" />
          <rect x="34" y="34" width="18" height="18" rx="5" fill="#F7F5FA" opacity="0.85" />
          <rect x="58" y="22" width="14" height="14" rx="4" fill="#8B5CF6" />
          <rect x="58" y="44" width="14" height="14" rx="4" fill="#F1BE3B" />
        </svg>
      )}
      {motif === 'grid' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="200" fill="#F7F5FA" />
          <rect x="28" y="28" width="120" height="144" rx="20" fill="#211735" />
          <rect x="164" y="28" width="128" height="66" rx="18" fill="#8B5CF6" />
          <rect x="164" y="108" width="76" height="64" rx="18" fill="#F1BE3B" />
          <rect x="252" y="108" width="40" height="64" rx="18" fill="#E6E1EF" />
          <line x1="48" y1="74" x2="124" y2="74" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
          <line x1="48" y1="96" x2="104" y2="96" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
          <line x1="48" y1="118" x2="112" y2="118" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
        </svg>
      )}
      {motif === 'dialogue' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="200" fill="#F0EBFC" />
          <rect x="34" y="34" width="174" height="66" rx="33" fill="#211735" />
          <rect x="112" y="102" width="174" height="66" rx="33" fill="#8B5CF6" />
          <circle cx="80" cy="67" r="8" fill="#F1BE3B" />
          <line x1="104" y1="67" x2="176" y2="67" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
          <line x1="146" y1="135" x2="238" y2="135" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
          <circle cx="254" cy="135" r="8" fill="#F1BE3B" />
        </svg>
      )}
      {motif === 'bars' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="200" fill="#211735" />
          <rect x="44" y="114" width="38" height="58" rx="12" fill="#8B5CF6" opacity="0.55" />
          <rect x="98" y="88" width="38" height="84" rx="12" fill="#8B5CF6" opacity="0.8" />
          <rect x="152" y="64" width="38" height="108" rx="12" fill="#8B5CF6" />
          <rect x="206" y="42" width="38" height="130" rx="12" fill="#F1BE3B" />
          <path d="M56 96 L117 70 L171 48 L225 28" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.85" />
          <circle cx="225" cy="28" r="5" fill="#F1BE3B" />
        </svg>
      )}
      {motif === 'compass' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="200" fill="#FAF8FE" />
          <circle cx="160" cy="100" r="68" fill="#211735" />
          <circle cx="160" cy="100" r="44" fill="#8B5CF6" />
          <path d="M160 50 L182 100 L160 150 L138 100 Z" fill="#F1BE3B" />
          <circle cx="160" cy="100" r="10" fill="#FFFFFF" />
          <rect x="34" y="34" width="16" height="16" rx="5" fill="#8B5CF6" opacity="0.4" />
          <rect x="268" y="148" width="22" height="22" rx="7" fill="#F1BE3B" opacity="0.65" />
        </svg>
      )}
      {motif === 'layers' && (
        <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="200" fill="#211735" />
          <rect x="46" y="42" width="150" height="90" rx="22" fill="#8B5CF6" opacity="0.55" />
          <rect x="86" y="58" width="150" height="90" rx="22" fill="#8B5CF6" />
          <rect x="126" y="74" width="150" height="90" rx="22" fill="#F1BE3B" />
          <circle cx="201" cy="119" r="18" fill="#211735" />
          <path d="M195 119 L200 124 L209 114" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )}
    </div>
  );
}
