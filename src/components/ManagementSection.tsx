import { AlertCircle, ArrowUpRight, BarChart3, Check, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { MANAGEMENT_EXPLICIT_LIMITS, MANAGEMENT_PLANS } from '../data/studioData';
import { buildWhatsAppUrl } from '../utils/projectEstimator';

interface ManagementSectionProps {
  onSelectOffering: (offeringId: string) => void;
}

export function ManagementSection({ onSelectOffering }: ManagementSectionProps) {
  return (
    <section
      id="gestao"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24 border-b border-[#D9DDE0]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Unit 02 Header & Positioning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B87348]">
              <BarChart3 className="h-4 w-4" />
              <span>Unidade 02 · Gestão e Inteligência Empresarial</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#292B2D] text-balance">
              Análise de números, organização de indicadores e clareza para decidir
            </h2>
            <p className="text-sm sm:text-base text-[#292B2D]/80 leading-relaxed max-w-2xl">
              A CS22 ajuda empresas a compreender melhor seus números, identificar gargalos,
              organizar indicadores e tomar decisões com mais clareza. Nossa proposta é{' '}
              <strong className="font-semibold text-[#292B2D]">
                analisar, interpretar, orientar, planejar e acompanhar
              </strong>
              .
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#F5F6F7] border border-[#D9DDE0] p-4 sm:p-5 text-xs sm:text-sm text-[#292B2D]/80 leading-relaxed">
            <strong className="font-semibold text-[#292B2D] block mb-1">
              O que esta unidade não é:
            </strong>
            Não atuamos como escritório contábil, departamento financeiro terceirizado, BPO
            operacional ou serviço de execução administrativa.
          </div>
        </div>

        {/* Plans A, B, C */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {MANAGEMENT_PLANS.map((plan, idx) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col justify-between rounded-2xl p-6 sm:p-7 border transition-all duration-200 hover:-translate-y-0.5 ${
                plan.highlighted
                  ? 'bg-[#292B2D] text-white border-[#292B2D] shadow-[0_18px_40px_rgba(41,43,45,0.14)]'
                  : 'bg-[#F5F6F7] text-[#292B2D] border-[#D9DDE0] hover:bg-white hover:border-[#B87348]/60'
              }`}
            >
              <div>
                <div
                  className={`text-xs font-mono font-semibold mb-2 ${
                    plan.highlighted ? 'text-[#B87348]' : 'text-[#3978B9]'
                  }`}
                >
                  Plano {plan.letter} · Gestão Empresarial
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{plan.name}</h3>

                <div className="mb-4 pb-4 border-b border-current/12">
                  <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums">
                    {plan.price}
                  </div>
                  <div
                    className={`text-xs mt-1 ${
                      plan.highlighted ? 'text-[#D9DDE0]' : 'text-[#292B2D]/70'
                    }`}
                  >
                    {plan.billingCycle}
                  </div>
                </div>

                <p
                  className={`text-sm leading-relaxed mb-5 ${
                    plan.highlighted ? 'text-[#D9DDE0]' : 'text-[#292B2D]/80'
                  }`}
                >
                  {plan.summary}
                </p>

                <div
                  className={`text-xs font-semibold mb-2.5 ${
                    plan.highlighted ? 'text-white' : 'text-[#292B2D]'
                  }`}
                >
                  Entregas incluídas:
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <Check
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          plan.highlighted ? 'text-[#B87348]' : 'text-[#3978B9]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={buildWhatsAppUrl(
                    `Olá, equipe CS22! Gostaria de contratar o plano ${plan.name} (${plan.price} · ${plan.billingCycle}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    plan.highlighted
                      ? 'bg-[#B87348] hover:bg-[#9A5B35] text-white'
                      : 'bg-[#292B2D] hover:bg-[#3978B9] text-white'
                  }`}
                >
                  <span>Solicitar pelo WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectOffering(plan.id)}
                  className={`inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    plan.highlighted
                      ? 'border-white/20 text-[#D9DDE0] hover:bg-white/10'
                      : 'border-[#D9DDE0] bg-white text-[#292B2D] hover:border-[#292B2D]/40'
                  }`}
                >
                  Selecionar no formulário
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Explicit Service Limits Panel */}
        <div className="rounded-2xl bg-[#F5F6F7] border border-[#D9DDE0] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[#D9DDE0]">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="h-5 w-5 text-[#B87348] shrink-0" />
              <h3 className="font-display text-lg font-bold text-[#292B2D]">
                Limites explícitos do serviço de Gestão e Inteligência Empresarial
              </h3>
            </div>
            <span className="text-xs font-medium text-[#292B2D]/70">
              Não é BPO operacional nem terceirização financeira
            </span>
          </div>

          <p className="text-sm text-[#292B2D]/80 leading-relaxed">
            Os planos acima <strong>não incluem automaticamente</strong> execução operacional de
            rotinas da empresa. A empresa cliente fornece os dados e executa as ações, enquanto a
            CS22 analisa, acompanha e orienta dentro do escopo contratado:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {MANAGEMENT_EXPLICIT_LIMITS.map((limit) => (
              <div
                key={limit}
                className="flex items-center gap-2.5 rounded-xl bg-white border border-[#D9DDE0] px-3.5 py-3 text-xs sm:text-sm text-[#292B2D]"
              >
                <XCircle aria-hidden="true" className="h-4 w-4 text-[#B87348] shrink-0" />
                <span>{limit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
