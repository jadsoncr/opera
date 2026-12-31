import { Check, CheckCircle2, Copy, Mail, MessageCircle } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  BUYER_PAINS_THREE,
  CONTACT_EMAIL,
  DIFFICULTY_OPTIONS,
  PAIN_POINTS,
  WHATSAPP_NUMBER,
} from '../data/siteData';
import { captureAttribution, trackEvent, trackWhatsAppClick } from '../utils/analytics';

interface EvaluationFormProps {
  defaultSegment?: 'Imobiliária' | 'E-commerce' | '';
  selectedPainIds?: string[];
  heading?: string;
  subheading?: string;
}

export function EvaluationForm({
  defaultSegment = '',
  selectedPainIds = [],
  heading = 'Vamos entender o que sua empresa precisa organizar no marketing?',
  subheading = 'Conte o cenário atual. O site prepara um resumo para você encaminhar pelo WhatsApp ou e-mail. A OPERADigi só recebe a solicitação depois desse envio.',
}: EvaluationFormProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [segment, setSegment] = useState<string>(defaultSegment);
  const [channel, setChannel] = useState('');
  const [contact, setContact] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [showPrivacyNote, setShowPrivacyNote] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const formStartedRef = useRef(false);

  useEffect(() => {
    setSegment(defaultSegment);
  }, [defaultSegment]);

  const markFormStart = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackEvent('form_start', { segment: segment || 'nao_informado' });
    }
  };

  const selectedPainLabels = [
    ...BUYER_PAINS_THREE.filter((p) => selectedPainIds.includes(p.id)).map(
      (p) => p.label,
    ),
    ...PAIN_POINTS.filter((p) => selectedPainIds.includes(p.id)).map(
      (p) => p.title,
    ),
  ];

  const attribution = captureAttribution();

  const summaryText = [
    'Solicitação de avaliação — OPERADigi',
    `Nome: ${name}`,
    `Empresa: ${company}`,
    `Segmento: ${segment}`,
    `Site ou Instagram: ${channel}`,
    `Contato: ${contact}`,
    `Principal dificuldade: ${difficulty}`,
    selectedPainLabels.length > 0
      ? `Desafios marcados na página: ${selectedPainLabels.join(', ')}`
      : null,
    `Origem capturada: ${attribution.utm_source}${
      attribution.utm_campaign ? ` / ${attribution.utm_campaign}` : ''
    }`,
    `Página de entrada: ${attribution.landing_page}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !channel.trim() || !contact.trim()) {
      setError('Preencha nome, empresa, site ou Instagram e seu contato.');
      return;
    }
    if (!segment) {
      setError('Selecione o segmento da empresa.');
      return;
    }
    if (!difficulty) {
      setError('Selecione a principal dificuldade da operação.');
      return;
    }
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim());
    const digits = contact.replace(/\D/g, '');
    if (!looksLikeEmail && digits.length < 10) {
      setError('Informe um e-mail válido ou WhatsApp com DDD.');
      return;
    }
    if (!lgpdConsent) {
      setError('Confirme o consentimento para uso dos dados.');
      return;
    }

    setError('');
    trackEvent('form_submit', {
      segment,
      difficulty,
      origin: attribution.utm_source,
      has_campaign: Boolean(attribution.utm_campaign),
    });
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="avaliacao"
      className="scroll-mt-24 border-t border-line bg-canvas-soft section-space"
    >
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-violet-600">
              Avaliação comercial
            </p>
            <h2 className="mt-3">{heading}</h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {subheading}
            </p>
            <div className="mt-8 space-y-3 border-t border-line pt-6 text-base text-ink-muted">
              <p>Depois do envio, você encaminha o resumo pelo WhatsApp ou e-mail.</p>
              <p>O próximo passo é uma conversa de diagnóstico para entender a operação.</p>
              <p>Não publicamos preços antes de dimensionar o escopo.</p>
              <p>Implantação, operação mensal e serviços adicionais são explicados com clareza.</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="fluid-enter space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-violet-600" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-plum-900">
                        Resumo pronto para envio
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-ink-muted">
                        O site não envia o formulário automaticamente. Copie o
                        resumo ou continue pelo WhatsApp ou e-mail para que a
                        OPERADigi receba sua solicitação.
                      </p>
                    </div>
                  </div>

                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-2xl border border-line bg-canvas-soft p-4 font-mono text-sm leading-relaxed text-plum-900">
                    {summaryText}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        trackWhatsAppClick('form_confirmation', {
                          segment,
                        });
                        trackEvent('generate_lead', {
                          segment,
                          origin: attribution.utm_source,
                          has_campaign: Boolean(attribution.utm_campaign),
                          lead_status: 'encaminhamento_iniciado',
                          channel: 'whatsapp',
                        });
                      }}
                      className="btn-primary"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Continuar no WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="btn-dark"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Resumo copiado' : 'Copiar resumo'}
                    </button>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `Avaliação Operação Digital — ${company}`,
                      )}&body=${encodeURIComponent(summaryText)}`}
                      className="btn-secondary"
                      onClick={() =>
                        trackEvent('generate_lead', {
                          segment,
                          origin: attribution.utm_source,
                          has_campaign: Boolean(attribution.utm_campaign),
                          lead_status: 'encaminhamento_iniciado',
                          channel: 'email',
                        })
                      }
                    >
                      <Mail className="h-4 w-4" />
                      Enviar por e-mail
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer px-3 py-2.5 text-sm font-medium text-ink-muted hover:text-plum-900"
                    >
                      Editar dados
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  onFocusCapture={markFormStart}
                  onChangeCapture={markFormStart}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="eval-name" className="block text-base font-medium text-plum-900">
                        Nome
                      </label>
                      <input
                        id="eval-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        className="mt-1.5 w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-base text-plum-900 placeholder:text-ink-subtle focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="eval-company" className="block text-base font-medium text-plum-900">
                        Nome da empresa
                      </label>
                      <input
                        id="eval-company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Nome da empresa"
                        className="mt-1.5 w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-base text-plum-900 placeholder:text-ink-subtle focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="eval-segment" className="block text-base font-medium text-plum-900">
                        Segmento
                      </label>
                      <select
                        id="eval-segment"
                        value={segment}
                        onChange={(e) => setSegment(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-base text-plum-900 focus:border-violet-500 focus:outline-none"
                      >
                        <option value="">Selecione o segmento</option>
                        <option value="Imobiliária">Imobiliária</option>
                        <option value="E-commerce">E-commerce</option>
                        <option value="Operação de afiliados">Operação de afiliados</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="eval-channel" className="block text-base font-medium text-plum-900">
                        Site ou Instagram
                      </label>
                      <input
                        id="eval-channel"
                        type="text"
                        value={channel}
                        onChange={(e) => setChannel(e.target.value)}
                        placeholder="@suaempresa ou site.com.br"
                        className="mt-1.5 w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-base text-plum-900 placeholder:text-ink-subtle focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="eval-contact" className="block text-base font-medium text-plum-900">
                        WhatsApp ou e-mail
                      </label>
                      <input
                        id="eval-contact"
                        type="text"
                        autoComplete="email"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="(11) 99999-9999 ou voce@empresa.com.br"
                        className="mt-1.5 w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-base text-plum-900 placeholder:text-ink-subtle focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="eval-difficulty" className="block text-base font-medium text-plum-900">
                        Principal dificuldade
                      </label>
                      <select
                        id="eval-difficulty"
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-base text-plum-900 focus:border-violet-500 focus:outline-none"
                      >
                        <option value="">Selecione a principal dificuldade</option>
                        {DIFFICULTY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {selectedPainLabels.length > 0 && (
                    <div className="rounded-2xl border border-line bg-iris-50 px-4 py-3 text-sm leading-relaxed text-plum-900">
                      <span className="font-semibold text-violet-700">
                        Situações marcadas na página:
                      </span>{' '}
                      {selectedPainLabels.join(' · ')}
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="flex cursor-pointer items-start gap-2.5 text-base leading-relaxed text-ink-muted">
                      <input
                        type="checkbox"
                        checked={lgpdConsent}
                        onChange={(e) => setLgpdConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-line-strong accent-violet-600"
                      />
                      <span>
                        Concordo em fornecer meus dados exclusivamente para
                        avaliação comercial e retorno da OPERADigi.{' '}
                        <button
                          type="button"
                          onClick={() => setShowPrivacyNote((prev) => !prev)}
                          className="cursor-pointer font-semibold text-violet-700 underline underline-offset-2"
                        >
                          Como usamos seus dados
                        </button>
                      </span>
                    </label>
                    {showPrivacyNote && (
                      <p
                        id="uso-de-dados"
                        className="fluid-enter rounded-xl border border-line bg-canvas-soft p-3 text-sm leading-relaxed text-ink-muted"
                      >
                        Seus dados são utilizados apenas para preparar a
                        avaliação da sua operação digital e realizar o retorno
                        solicitado. Não comercializamos nem compartilhamos
                        informações com terceiros para fins de propaganda. Você
                        pode solicitar a exclusão a qualquer momento pelos
                        nossos canais oficiais.
                      </p>
                    )}
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Avaliar minha operação
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
