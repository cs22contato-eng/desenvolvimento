import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTRACTING_METHODOLOGY, FAQ_ITEMS, FaqItem } from '../data/studioData';
import { filterFaqItems } from '../utils/projectEstimator';

type FaqFilter = 'todas' | FaqItem['category'];

export function CasesAndProcessSection() {
  const [faqFilter, setFaqFilter] = useState<FaqFilter>('todas');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs = filterFaqItems(FAQ_ITEMS, faqFilter);

  return (
    <>
      {/* 7. Como funciona a contratação (9 etapas comerciais) */}
      <section
        id="contratacao"
        className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24 border-b border-[#D9DDE0]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
              Metodologia Comercial
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#292B2D] text-balance">
              Como funciona a contratação em 9 etapas claras
            </h2>
            <p className="text-sm sm:text-base text-[#292B2D]/80">
              Cada projeto de desenvolvimento possui escopo, prazo, entregas e condições definidas;
              cada serviço de gestão tem responsabilidades e limites formalizados.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONTRACTING_METHODOLOGY.map((step, idx) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-[#F5F6F7] border border-[#D9DDE0] p-5 sm:p-6 hover:bg-white hover:border-[#3978B9]/45 transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="font-mono text-xs font-semibold text-[#B87348] tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="font-display text-base font-bold text-[#292B2D]">{step.title}</h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#292B2D]/80">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Perguntas Frequentes (10 FAQs objetivas) */}
      <section
        id="faq"
        className="scroll-mt-24 bg-[#F5F6F7] py-16 sm:py-20 lg:py-24 border-b border-[#D9DDE0]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#B87348]">
                Perguntas Frequentes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#292B2D] text-balance">
                Dúvidas sobre sistemas, desenvolvimento e gestão empresarial
              </h2>
              <p className="text-sm sm:text-base text-[#292B2D]/80">
                Respostas diretas sobre implantação, orçamento, mensalidade, limites e suporte.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar perguntas frequentes"
              className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-xl bg-[#EAECEF] border border-[#D9DDE0] self-start lg:self-auto"
            >
              {(
                [
                  { id: 'todas', label: 'Todas (10)' },
                  { id: 'Sistemas & Desenvolvimento', label: 'Sistemas & Dev' },
                  { id: 'Gestão & Contratação', label: 'Gestão & Contrato' },
                ] as { id: FaqFilter; label: string }[]
              ).map((tab) => {
                const isActive = faqFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFaqFilter(tab.id)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#292B2D] shadow-xs'
                        : 'text-[#292B2D]/70 hover:text-[#292B2D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 max-w-4xl">
            {visibleFaqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-xl bg-white border border-[#D9DDE0] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F5F6F7]/60 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-[#3978B9] block">
                        {item.category}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold text-[#292B2D] block">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 text-[#292B2D]/60 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#3978B9]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-[#292B2D]/85 border-t border-[#D9DDE0]/60">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
