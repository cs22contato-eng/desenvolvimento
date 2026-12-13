import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, MessageCircle, RotateCcw } from 'lucide-react';
import { ServicePillarKey } from '../data/studioData';
import {
  BriefingValidationErrors,
  buildServiceWhatsAppMessage,
  buildWhatsAppUrl,
  getOfferingById,
  getOfferingsByPillar,
  SERVICE_PILLAR_LABELS,
  validateBriefingForm,
} from '../utils/projectEstimator';

interface ProjectBriefingSectionProps {
  selectedOfferingId: string | null;
}

interface SubmittedRecord {
  name: string;
  company: string;
  email: string;
  offeringLabel: string;
  offeringPrice: string;
  whatsappUrl: string;
}

const PILLAR_BUTTONS: { id: ServicePillarKey; label: string }[] = [
  { id: 'erp-crm', label: 'Sistemas ERP & CRM' },
  { id: 'desenvolvimento', label: 'Desenvolvimento Digital' },
  { id: 'gestao', label: 'Gestão Empresarial' },
];

export function ProjectBriefingSection({ selectedOfferingId }: ProjectBriefingSectionProps) {
  const [pillar, setPillar] = useState<ServicePillarKey>('erp-crm');
  const [offeringId, setOfferingId] = useState<string>('erp-essencial');
  const [includeTraining, setIncludeTraining] = useState<boolean>(false);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<BriefingValidationErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);

  useEffect(() => {
    if (!selectedOfferingId) return;
    const matched = getOfferingById(selectedOfferingId);
    setPillar(matched.pillar);
    setOfferingId(matched.id);
    setSubmitted(null);
  }, [selectedOfferingId]);

  const handlePillarChange = (nextPillar: ServicePillarKey) => {
    setPillar(nextPillar);
    const firstOption = getOfferingsByPillar(nextPillar)[0];
    if (firstOption) {
      setOfferingId(firstOption.id);
    }
    if (nextPillar !== 'erp-crm') {
      setIncludeTraining(false);
    }
  };

  const pillarOptions = getOfferingsByPillar(pillar);
  const currentOffering = getOfferingById(offeringId);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    buildServiceWhatsAppMessage({
      offering: currentOffering,
      includeTraining,
    })
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBriefingForm({
      name,
      company,
      email,
      phone,
      description,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(
      buildServiceWhatsAppMessage({
        offering: currentOffering,
        includeTraining,
        values: { name, company, email, phone, description },
      })
    );

    setErrors({});
    setSubmitted({
      name: name.trim(),
      company: company.trim() || 'Empresa não informada',
      email: email.trim(),
      offeringLabel: currentOffering.label,
      offeringPrice: currentOffering.priceLabel,
      whatsappUrl,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setDescription('');
    setErrors({});
  };

  return (
    <section id="contato" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
            Atendimento Comercial & Orçamento
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#292B2D] text-balance">
            Solicite uma proposta ou fale diretamente pelo WhatsApp
          </h2>
          <p className="text-sm sm:text-base text-[#292B2D]/80">
            Selecione a frente desejada para estruturar seu atendimento com transparência de valores
            e enviar os detalhes para nossa equipe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Service selector + instant summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#F5F6F7] border border-[#D9DDE0] p-6 space-y-6">
              <div>
                <div className="text-xs font-semibold text-[#292B2D] mb-2.5">
                  1. Frente de atendimento
                </div>
                <div className="space-y-2">
                  {PILLAR_BUTTONS.map((item) => {
                    const isSelected = pillar === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handlePillarChange(item.id)}
                        className={`w-full min-h-[42px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#292B2D] text-white border-[#292B2D]'
                            : 'bg-white text-[#292B2D] border-[#D9DDE0] hover:border-[#3978B9]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#292B2D] mb-2.5">
                  2. Plano ou solução
                </div>
                <div className="space-y-2">
                  {pillarOptions.map((option) => {
                    const isSelected = offeringId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setOfferingId(option.id)}
                        className={`w-full min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-white text-[#292B2D] border-[#3978B9] font-semibold shadow-xs'
                            : 'bg-white/70 text-[#292B2D]/80 border-[#D9DDE0] hover:border-[#292B2D]/35'
                        }`}
                      >
                        <span className="truncate">{option.label}</span>
                        <span className="font-mono text-xs text-[#3978B9] shrink-0 tabular-nums">
                          {option.priceLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {pillar === 'erp-crm' && (
                <div>
                  <div className="text-xs font-semibold text-[#292B2D] mb-2">
                    3. Adicional opcional (ERP)
                  </div>
                  <button
                    type="button"
                    aria-pressed={includeTraining}
                    onClick={() => setIncludeTraining((prev) => !prev)}
                    className={`w-full min-h-[42px] px-3.5 py-2 rounded-lg text-xs sm:text-sm border text-left flex items-center justify-between transition-colors cursor-pointer ${
                      includeTraining
                        ? 'bg-[#292B2D] text-white border-[#292B2D] font-semibold'
                        : 'bg-white text-[#292B2D] border-[#D9DDE0] hover:border-[#3978B9]'
                    }`}
                  >
                    <span>Incluir treinamento adicional</span>
                    <span className="font-mono text-xs tabular-nums">R$ 79</span>
                  </button>
                </div>
              )}
            </div>

            {/* Selection Summary Card */}
            <div
              data-testid="architecture-blueprint"
              className="rounded-2xl bg-[#292B2D] text-white p-6 space-y-4 border border-[#292B2D]"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B87348]">
                  <Layers className="h-4 w-4" />
                  <span>Resumo selecionado</span>
                </div>
                <span className="text-xs text-[#D9DDE0]">
                  {SERVICE_PILLAR_LABELS[pillar]}
                </span>
              </div>

              <div>
                <div className="text-xs text-[#D9DDE0]/80">{currentOffering.label}</div>
                <div className="font-display text-2xl font-bold text-white mt-0.5 tabular-nums">
                  {currentOffering.priceLabel}
                </div>
                <div className="text-xs text-[#B87348] mt-1 tabular-nums">
                  {currentOffering.secondaryLabel}
                  {pillar === 'erp-crm' && includeTraining ? ' · + Treinamento R$ 79' : ''}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#D9DDE0] leading-relaxed">
                {currentOffering.scopeNote}
              </p>

              <div className="pt-2">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#3978B9] hover:bg-[#2B5E94] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enviar seleção para o WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Validated Lead Capture Form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#F5F6F7] border border-[#D9DDE0] p-6 sm:p-8">
            {submitted ? (
              <div
                data-testid="briefing-confirmation"
                className="py-8 sm:py-12 space-y-6"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-[#D9DDE0] text-[#3978B9]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-[#292B2D]">
                    Solicitação registrada com sucesso
                  </h3>
                  <p className="text-sm sm:text-base text-[#292B2D]/80 max-w-xl">
                    Obrigado, <strong className="font-semibold text-[#292B2D]">{submitted.name}</strong>.
                    Seus dados para <strong className="font-semibold text-[#292B2D]">{submitted.company}</strong>{' '}
                    ({submitted.email}) estão prontos para o próximo passo no atendimento comercial.
                  </p>
                </div>

                <div className="rounded-xl bg-white border border-[#D9DDE0] p-5 space-y-2 text-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-[#292B2D]/70">Opção selecionada</span>
                    <span className="font-semibold text-[#292B2D]">
                      {submitted.offeringLabel}
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-[#292B2D]/70">Referência de valor</span>
                    <span className="font-semibold text-[#3978B9] tabular-nums">
                      {submitted.offeringPrice}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={submitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#3978B9] hover:bg-[#2B5E94] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Continuar no WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white border border-[#D9DDE0] text-sm font-semibold text-[#292B2D] hover:border-[#292B2D]/40 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Enviar nova solicitação</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#D9DDE0]">
                  <h3 className="font-display text-xl font-bold text-[#292B2D]">
                    Conte sobre a necessidade da sua empresa
                  </h3>
                  <p className="text-xs sm:text-sm text-[#292B2D]/75 mt-1">
                    Preencha os campos abaixo para iniciar a etapa de entendimento do negócio e
                    análise da solução.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="briefing-name"
                      className="block text-xs font-semibold text-[#292B2D] mb-1.5"
                    >
                      Nome completo *
                    </label>
                    <input
                      id="briefing-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Mariana Costa"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D9DDE0] bg-white text-sm text-[#292B2D] placeholder:text-[#292B2D]/45 focus:outline-none focus:border-[#3978B9]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="briefing-company"
                      className="block text-xs font-semibold text-[#292B2D] mb-1.5"
                    >
                      Empresa
                    </label>
                    <input
                      id="briefing-company"
                      name="company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ex.: Grupo Horizonte"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D9DDE0] bg-white text-sm text-[#292B2D] placeholder:text-[#292B2D]/45 focus:outline-none focus:border-[#3978B9]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="briefing-email"
                      className="block text-xs font-semibold text-[#292B2D] mb-1.5"
                    >
                      E-mail profissional *
                    </label>
                    <input
                      id="briefing-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voce@empresa.com.br"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D9DDE0] bg-white text-sm text-[#292B2D] placeholder:text-[#292B2D]/45 focus:outline-none focus:border-[#3978B9]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="briefing-phone"
                      className="block text-xs font-semibold text-[#292B2D] mb-1.5"
                    >
                      WhatsApp / Telefone
                    </label>
                    <input
                      id="briefing-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(18) 99162-1455"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D9DDE0] bg-white text-sm text-[#292B2D] placeholder:text-[#292B2D]/45 focus:outline-none focus:border-[#3978B9]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="briefing-description"
                    className="block text-xs font-semibold text-[#292B2D] mb-1.5"
                  >
                    Necessidade da empresa *
                  </label>
                  <textarea
                    id="briefing-description"
                    name="description"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Conte brevemente se busca implantar ERP/CRM, desenvolver um projeto digital sob demanda ou contratar diagnóstico/acompanhamento de gestão."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D9DDE0] bg-white text-sm text-[#292B2D] placeholder:text-[#292B2D]/45 focus:outline-none focus:border-[#3978B9]"
                  />
                  {errors.description && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-[#292B2D]/75">
                    Opção ativa: <strong className="text-[#292B2D]">{currentOffering.label}</strong>{' '}
                    · <span className="tabular-nums">{currentOffering.priceLabel}</span>
                  </span>

                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#292B2D] hover:bg-[#3978B9] text-white text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3978B9]"
                  >
                    <span>Registrar e ir para WhatsApp</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
