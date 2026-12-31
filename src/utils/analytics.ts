export type AnalyticsEventName =
  | 'view_home'
  | 'view_solutions'
  | 'view_real_estate'
  | 'view_ecommerce'
  | 'view_services'
  | 'view_radar'
  | 'view_lab'
  | 'view_about'
  | 'view_contact'
  | 'view_segment'
  | 'click_primary_cta'
  | 'click_assessment'
  | 'click_whatsapp'
  | 'whatsapp_click'
  | 'read_article'
  | 'article_scroll_75'
  | 'lab_tool_complete'
  | 'form_start'
  | 'form_submit'
  | 'generate_lead';

export interface AttributionData {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  referrer: string;
  landing_page: string;
  captured_at: string;
}

const STORAGE_KEY = 'operadigi_attribution_v1';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function captureAttribution(): AttributionData {
  if (typeof window === 'undefined') {
    return {
      utm_source: 'direct',
      utm_medium: '',
      utm_campaign: '',
      utm_content: '',
      utm_term: '',
      referrer: '',
      landing_page: '/',
      captured_at: '',
    };
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const hasUtm =
      params.has('utm_source') ||
      params.has('utm_medium') ||
      params.has('utm_campaign') ||
      params.has('utm_content') ||
      params.has('utm_term');

    const storedRaw = window.sessionStorage.getItem(STORAGE_KEY);
    if (storedRaw && !hasUtm) {
      return JSON.parse(storedRaw) as AttributionData;
    }

    const ref = document.referrer || '';
    const inferredSource = ref.includes('instagram.com')
      ? 'instagram'
      : ref.includes('google.')
      ? 'google_organic'
      : ref.includes('whatsapp') || ref.includes('wa.me')
      ? 'whatsapp'
      : ref
      ? 'referral'
      : 'direct';

    const data: AttributionData = {
      utm_source: params.get('utm_source') || inferredSource,
      utm_medium: params.get('utm_medium') || (hasUtm ? '' : ref ? 'referral' : 'none'),
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
      utm_term: params.get('utm_term') || '',
      referrer: ref,
      landing_page: window.location.pathname,
      captured_at: new Date().toISOString(),
    };

    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  } catch {
    return {
      utm_source: 'direct',
      utm_medium: '',
      utm_campaign: '',
      utm_content: '',
      utm_term: '',
      referrer: '',
      landing_page: '/',
      captured_at: '',
    };
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  payload: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === 'undefined') return;
  const attribution = captureAttribution();
  const eventPayload = {
    event: eventName,
    page_path: window.location.pathname,
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign,
    ...payload,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(eventPayload);

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, eventPayload);
  }
}

export function trackAssessmentClick(
  source: string,
  payload: Record<string, string | number | boolean> = {},
): void {
  trackEvent('click_primary_cta', { source, ...payload });
  trackEvent('click_assessment', { source, ...payload });
}

/**
 * Instrumentação local via dataLayer/gtag.
 * Não envia nome, empresa, contato, site ou Instagram.
 *
 * view_segment: visita às páginas /imobiliarias e /ecommerce.
 * click_assessment: clique em CTAs de avaliação.
 * form_start: primeira interação com o formulário.
 * form_submit: resumo preparado no navegador; o envio ainda não ocorreu.
 * generate_lead: visitante iniciou o encaminhamento do resumo por WhatsApp ou e-mail.
 * whatsapp_click: abertura de conversa no WhatsApp, inclusive o botão flutuante.
 * generate_lead não dispara só porque o WhatsApp foi aberto.
 */
export function trackWhatsAppClick(
  source: string,
  payload: Record<string, string | number | boolean> = {},
): void {
  trackEvent('click_whatsapp', { source, ...payload });
  trackEvent('whatsapp_click', { source, ...payload });
}
