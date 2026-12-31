import { useState } from 'react';
import { RadarArticle } from '../data/editorialData';
import campaignsImg from '../assets/images/editorial_campaigns_calendar_1798678913735.jpg';
import contentGridImg from '../assets/images/editorial_content_grid_1798678635314.jpg';
import customerListeningImg from '../assets/images/editorial_customer_listening_1798678637121.jpg';
import dataAnalyticsImg from '../assets/images/editorial_data_analytics_1798678636768.jpg';
import realEstateImg from '../assets/images/editorial_realestate_award_1798678913466.jpg';
import ecommerceImg from '../assets/images/editorial_ecommerce_symbol_1798678913819.jpg';

export const EDITORIAL_MEDIA: Record<
  RadarArticle['coverMotif'],
  { src: string; alt: string; concept: string }
> = {
  waves: {
    src: campaignsImg,
    alt: 'Mãos organizando um calendário de papel sobre mesa de pedra clara ao lado de pasta lilás e caneta dourada',
    concept: 'Calendário editorial e planejamento de campanhas',
  },
  grid: {
    src: contentGridImg,
    alt: 'Mãos organizando cartões fotográficos e enquadramentos editoriais em bancada clara',
    concept: 'Curadoria visual e ritmo de grade editorial',
  },
  dialogue: {
    src: customerListeningImg,
    alt: 'Estrategistas de marketing analisando percepções e dados de clientes em sala de reunião',
    concept: 'Escuta ativa e análise qualitativa do consumidor',
  },
  bars: {
    src: dataAnalyticsImg,
    alt: 'Tablet sobre mesa arquitetônica escura ao lado de caneta-tinteiro e peso de vidro em luz quente',
    concept: 'Análise executiva e leitura de indicadores de valor',
  },
  compass: {
    src: realEstateImg,
    alt: 'Chave de latão e planta arquitetônica sobre mesa de travertino com residência contemporânea ao fundo no pôr do sol',
    concept: 'Arquitetura autoral e entrega imobiliária',
  },
  layers: {
    src: ecommerceImg,
    alt: 'Caixa de envio aberta com produto em papel de seda, smartphone, etiqueta kraft, fita e tesoura dourada',
    concept: 'Jornada de e-commerce da vitrine ao unboxing',
  },
};

interface EditorialCoverProps {
  motif: RadarArticle['coverMotif'];
  alt?: string;
  aspectClass?: string;
  roundedClass?: string;
  className?: string;
}

export function EditorialCover({
  motif,
  alt,
  aspectClass = 'aspect-[16/10]',
  roundedClass = 'rounded-2xl',
  className = '',
}: EditorialCoverProps) {
  const [failed, setFailed] = useState(false);
  const media = EDITORIAL_MEDIA[motif];

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden ${roundedClass} bg-plum-900 ${className}`}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt ?? media.alt}
          className="flex h-full w-full items-end bg-gradient-to-br from-plum-900 via-[#322152] to-[#1a112b] p-5"
        >
          <span className="text-xs font-medium text-white/80">
            {media.concept}
          </span>
        </div>
      ) : (
        <img
          src={media.src}
          alt={alt ?? media.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
}
