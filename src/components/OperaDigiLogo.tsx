interface OperaDigiLogoProps {
  variant?: 'compact' | 'full' | 'mark';
  tone?: 'color' | 'dark' | 'white';
  className?: string;
}

const SOURCES = {
  compact: {
    color: '/brand/logo-compact.png',
    dark: '/brand/logo-compact-dark.png',
    white: '/brand/logo-compact-white.png',
  },
  full: {
    color: '/brand/logo-full.png',
    dark: '/brand/logo-full-dark.png',
    white: '/brand/logo-full-white.png',
  },
  mark: {
    color: '/brand/logo-mark.png',
    dark: '/brand/logo-mark-dark.png',
    white: '/brand/logo-mark-white.png',
  },
} as const;

const LABELS = {
  compact: 'OPERADigi',
  full: 'OPERADigi — Operações Digitais. Sua operação digital. Nossa execução.',
  mark: 'Símbolo OPERADigi',
} as const;

const DEFAULT_SIZE = {
  compact: 'h-9 w-auto sm:h-10',
  full: 'h-auto w-52 sm:w-60',
  mark: 'h-8 w-8',
} as const;

/**
 * Aplicações da marca extraídas do arquivo original
 * Logo_OPERADigi_em_Roxo_Vibrante_6150c416.png.
 * Não redesenha o símbolo nem o lettering.
 */
export function OperaDigiLogo({
  variant = 'compact',
  tone = 'color',
  className = '',
}: OperaDigiLogoProps) {
  return (
    <img
      src={SOURCES[variant][tone]}
      alt={LABELS[variant]}
      className={`max-w-full object-contain ${DEFAULT_SIZE[variant]} ${className}`}
      decoding="async"
    />
  );
}
