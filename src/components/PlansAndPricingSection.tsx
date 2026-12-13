import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ServicePillarKey } from '../data/studioData';
import {
  buildWhatsAppUrl,
  getOfferingsByPillar,
  SERVICE_PILLAR_LABELS,
} from '../utils/projectEstimator';

interface PlansAndPricingSectionProps {
  onSelectOffering: (offeringId: string) => void;
}

const PILLAR_TABS: { id: ServicePillarKey; shortLabel: string; description: string }[] = [
  {
    id: 'erp-crm',
    shortLabel: '01 · Sistemas ERP & CRM',
    description:
      'Revenda, configuração e implantação de ERP de plataforma parceira e CRM sob consulta.',
  },
  {
    id: 'desenvolvimento',
    shortLabel: '02 · Desenvolvimento Digital',
    description:
      'Desenvolvimento de software, sites, lojas, catálogos e ferramentas sob medida.',
  },
  {
    id: 'gestao',
    shortLabel: '03 · Gestão Empresarial',
    description:
      'Diagnóstico, acompanhamento mensal e inteligência de indicadores sem execução operacional.',
  },
];

export function PlansAndPricingSection({ onSelectOffering }: PlansAndPricingSectionProps) {
  const [activePillar, setActivePillar] = useState<ServicePillarKey>('erp-crm');
  const offerings = getOfferingsByPillar(activePillar);
  const currentTab = PILLAR_TABS.find((t) => t.id === activePillar) ?? PILLAR_TABS[0];

  return (
    <section
      id="planos"
      className="scroll-mt-24 bg-[#F5F6F7] py-16 sm:py-20 lg:py-24 border-b border-[#D9DDE0]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
              Planos e Preços
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#292B2D] text-balance">
              Comparativo transparente por frente de serviço
            </h2>
            <p className="text-sm sm:text-base text-[#292B2D]/80">
              Revenda de sistemas, desenvolvimento de software e gestão empresarial são serviços
              distintos — selecione uma frente para consultar valores e condições.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Frentes de serviço CS22"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-xl bg-[#EAECEF] border border-[#D9DDE0] self-start lg:self-auto"
          >
            {PILLAR_TABS.map((tab) => {
              const isSelected = activePillar === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePillar(tab.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#292B2D] shadow-xs'
                      : 'text-[#292B2D]/70 hover:text-[#292B2D]'
                  }`}
                >
                  {tab.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Pillar Descriptor */}
        <div className="mb-6 rounded-xl bg-white border border-[#D9DDE0] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-semibold text-[#292B2D]">
            {SERVICE_PILLAR_LABELS[activePillar]}
          </span>
          <span className="text-[#292B2D]/75">{currentTab.description}</span>
        </div>

        {/* Offering rows */}
        <div
          role="tabpanel"
          className={`grid grid-cols-1 md:grid-cols-2 ${
            offerings.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          } gap-5`}
        >
          {offerings.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl bg-white border border-[#D9DDE0] p-6 hover:border-[#3978B9]/55 transition-colors"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-[#292B2D] mb-2">
                  {item.label}
                </h3>
                <div className="font-display text-2xl font-bold text-[#3978B9] tabular-nums">
                  {item.priceLabel}
                </div>
                <div className="text-xs font-medium text-[#B87348] mt-1 mb-4 tabular-nums">
                  {item.secondaryLabel}
                </div>
                <p className="text-xs sm:text-sm text-[#292B2D]/75 leading-relaxed mb-5">
                  {item.scopeNote}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D9DDE0] flex items-center justify-between gap-2">
                <a
                  href={buildWhatsAppUrl(
                    `Olá, equipe CS22! Gostaria de avançar com: ${item.label} (${item.priceLabel}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-[#292B2D] hover:bg-[#3978B9] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onSelectOffering(item.id)}
                  className="inline-flex items-center min-h-[38px] px-3 py-2 rounded-lg border border-[#D9DDE0] hover:border-[#292B2D]/40 text-xs font-semibold text-[#292B2D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Solicitar proposta
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
