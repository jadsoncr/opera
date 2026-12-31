interface OperaDigiLogoProps {
  variant?: 'compact' | 'full' | 'mark';
  className?: string;
}

const LOGO_FONT =
  '"Google Sans", "Google Sans Flex", "Plus Jakarta Sans", system-ui, sans-serif';

/**
 * Scalable vector recreation of the OPERADigi brand logo:
 * digital pixel cluster -> folded purple/gold chevron -> OPERA wordmark -> overlapping D/i/g/i capsules.
 */
export function OperaDigiLogo({
  variant = 'compact',
  className = '',
}: OperaDigiLogoProps) {
  if (variant === 'mark') {
    return (
      <svg
        viewBox="0 0 112 98"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Símbolo OPERADigi"
      >
        <g transform="translate(2, 1)">
          <PixelChevronMark />
        </g>
      </svg>
    );
  }

  if (variant === 'full') {
    return (
      <svg
        viewBox="0 0 604 198"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="OPERADigi — Operações Digitais. Sua operação digital. Nossa execução."
      >
        <g transform="translate(10, 6)">
          <PixelChevronMark />
          <WordmarkOperaAndDigi />
        </g>

        <line
          x1="76"
          y1="138"
          x2="136"
          y2="138"
          stroke="#260547"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="302"
          y="144"
          textAnchor="middle"
          fill="#260547"
          fontSize="19"
          fontWeight="500"
          letterSpacing="6"
          style={{ fontFamily: LOGO_FONT }}
        >
          OPERAÇÕES DIGITAIS
        </text>
        <line
          x1="468"
          y1="138"
          x2="528"
          y2="138"
          stroke="#260547"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <text
          x="302"
          y="181"
          textAnchor="middle"
          fill="#260547"
          fontSize="24"
          style={{ fontFamily: LOGO_FONT }}
        >
          <tspan fontWeight="400">Sua operação digital. </tspan>
          <tspan fontWeight="700">Nossa execução.</tspan>
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 584 114"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="OPERADigi"
    >
      <g transform="translate(2, 5)">
        <PixelChevronMark />
        <WordmarkOperaAndDigi />
      </g>
    </svg>
  );
}

function PixelChevronMark() {
  return (
    <g>
      {/* Trailing digital pixels moving into chevron */}
      <rect x="3" y="42" width="11" height="11" rx="3" fill="#5D1A98" />
      <rect x="15" y="25" width="11" height="11" rx="2.8" fill="#5D1A98" />
      <rect x="27" y="38" width="13" height="13" rx="3.2" fill="#5D1A98" />
      <rect x="15" y="59" width="12" height="12" rx="3" fill="#631FA0" />
      {/* Connected double pixel cluster */}
      <path
        d="M39 56H49C51.2 56 53 57.8 53 60V68C53 70.2 51.2 72 49 72H44.5C42.6 72 41 73.6 41 75.5V78C41 80.2 39.2 82 37 82H31.5C29.3 82 27.5 80.2 27.5 78V70.5C27.5 68.3 29.3 66.5 31.5 66.5H35C36.9 66.5 38.5 64.9 38.5 63V60C38.5 57.8 39 56 39 56Z"
        fill="#5D1A98"
      />

      {/* Inner amber fold shadow */}
      <path d="M58 46L87 60L62 77L58 46Z" fill="#D48900" />

      {/* Bottom gold ribbon wing */}
      <path
        d="M49 91L88 61.5"
        stroke="#FFC107"
        strokeWidth="19"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Upper royal purple arrow fold */}
      <path
        d="M46 17L92 49.5C96.8 52.9 96.8 60.1 92 63.5L76 74.5"
        stroke="#621CA1"
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 17L89 47.5"
        stroke="#6D22B0"
        strokeWidth="18"
        strokeLinecap="round"
      />
    </g>
  );
}

function WordmarkOperaAndDigi() {
  return (
    <g>
      {/* OPERA uppercase bold geometric wordmark */}
      <text
        x="110"
        y="81"
        fill="#260547"
        fontSize="73"
        fontWeight="700"
        letterSpacing="-2.4"
        style={{ fontFamily: LOGO_FONT }}
      >
        OPERA
      </text>

      {/* Capsule 1 (Deep Purple): D */}
      <rect x="357" y="21" width="60" height="79" rx="30" fill="#4E1382" />

      {/* Capsule 2 (Electric Iris): i g */}
      <rect x="410" y="13" width="90" height="87" rx="45" fill="#8958E5" />

      {/* Capsule 3 (Amber Gold): i */}
      <rect x="494" y="2" width="64" height="98" rx="32" fill="#FFC107" />

      {/* White letterforms spelling "Digi" across the three overlapping capsules */}
      <text
        x="387"
        y="81"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="58"
        fontWeight="700"
        style={{ fontFamily: LOGO_FONT }}
      >
        D
      </text>

      <text
        x="432"
        y="81"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="60"
        fontWeight="700"
        style={{ fontFamily: LOGO_FONT }}
      >
        i
      </text>

      <text
        x="473"
        y="79"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="60"
        fontWeight="700"
        style={{ fontFamily: LOGO_FONT }}
      >
        g
      </text>

      <text
        x="526"
        y="81"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="60"
        fontWeight="700"
        style={{ fontFamily: LOGO_FONT }}
      >
        i
      </text>
    </g>
  );
}
