import { ArrowUpRight, Check, Info, Layers, Server } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CUSTOM_DEV_SERVICES,
  DEV_EXAMPLE_POSSIBILITIES,
  DEV_LIFECYCLE_STEPS,
  ERP_PLANS,
} from '../data/studioData';
import { buildWhatsAppUrl } from '../utils/projectEstimator';

interface SolutionsSectionProps {
  onSelectOffering: (offeringId: string) => void;
}

export function SolutionsSection({ onSelectOffering }: SolutionsSectionProps) {
  const crmWhatsappUrl = buildWhatsAppUrl(
    'Olá, equipe CS22! Gostaria de consultar soluções de CRM para minha empresa.'
  );

  return (
    <div className="bg-white border-b border-[#D9DDE0]">
      {/* 3. UNIDADE 01 · A — SISTEMAS ERP E CRM (PLATAFORMA PARCEIRA) */}
      <section
        id="sistemas-erp"
        className="scroll-mt-24 py-16 sm:py-20 lg:py-24 border-b border-[#D9DDE0]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#3978B9]">
                <Server className="h-4 w-4" />
                <span>Unidade 01 · Revenda, Configuração e Implantação</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#292B2D] text-balance">
                Sistemas de gestão empresarial (ERP e CRM)
              </h2>
              <p className="text-sm sm:text-base text-[#292B2D]/80 leading-relaxed">
                Soluções ERP para organização e controle empresarial, com implantação estruturada
                para empresas que precisam sair de controles manuais.
              </p>
            </div>

            <div className="rounded-xl bg-[#F5F6F7] border border-[#D9DDE0] px-4 py-3 text-xs text-[#292B2D] shrink-0">
              Treinamento adicional opcional: <strong className="font-semibold">R$ 79</strong> ·
              CRM: <strong className="font-semibold">Sob consulta</strong>
            </div>
          </div>

          {/* 3 ERP plans + CRM consultation row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {ERP_PLANS.map((plan, idx) => (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between rounded-2xl p-6 sm:p-7 border transition-all duration-200 hover:-translate-y-0.5 ${
                  plan.highlighted
                    ? 'bg-[#292B2D] text-white border-[#292B2D] shadow-[0_18px_40px_rgba(41,43,45,0.14)]'
                    : 'bg-[#F5F6F7] text-[#292B2D] border-[#D9DDE0] hover:bg-white hover:border-[#3978B9]/55'
                }`}
              >
                <div>
                  <div
                    className={`text-xs font-semibold mb-2 ${
                      plan.highlighted ? 'text-[#B87348]' : 'text-[#3978B9]'
                    }`}
                  >
                    Sistema ERP · Plataforma parceira
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3">{plan.name}</h3>

                  <div className="mb-4 pb-4 border-b border-current/12">
                    <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums">
                      {plan.monthlyPrice}
                    </div>
                    <div
                      className={`text-xs sm:text-sm font-medium mt-1 tabular-nums ${
                        plan.highlighted ? 'text-[#D9DDE0]' : 'text-[#292B2D]/75'
                      }`}
                    >
                      {plan.implementationFee}
                    </div>
                  </div>

                  <p
                    className={`text-sm leading-relaxed mb-5 ${
                      plan.highlighted ? 'text-[#D9DDE0]' : 'text-[#292B2D]/80'
                    }`}
                  >
                    {plan.summary}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {plan.notes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <Check
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            plan.highlighted ? 'text-[#B87348]' : 'text-[#3978B9]'
                          }`}
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2">
                  <a
                    href={buildWhatsAppUrl(
                      `Olá, equipe CS22! Tenho interesse no ${plan.name} (${plan.monthlyPrice} · ${plan.implementationFee}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      plan.highlighted
                        ? 'bg-[#3978B9] hover:bg-[#2B5E94] text-white'
                        : 'bg-[#292B2D] hover:bg-[#3978B9] text-white'
                    }`}
                  >
                    <span>Contratar pelo WhatsApp</span>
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

          {/* CRM & Partner Platform Transparency Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-2xl bg-[#F5F6F7] border border-[#D9DDE0] p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#3978B9] mb-1">
                  Relacionamento Comercial
                </div>
                <h3 className="font-display text-lg font-bold text-[#292B2D]">
                  CRM — Sob consulta
                </h3>
                <p className="text-sm text-[#292B2D]/80 mt-2 leading-relaxed">
                  Estruturação para acompanhamento comercial e relacionamento com clientes, avaliada
                  conforme a necessidade da sua equipe de vendas.
                </p>
              </div>
              <div>
                <a
                  href={crmWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-white border border-[#D9DDE0] hover:border-[#3978B9] text-xs sm:text-sm font-semibold text-[#292B2D] transition-colors"
                >
                  <span>Consultar CRM no WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#3978B9]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#292B2D] text-[#F5F6F7] p-6 flex flex-col justify-center gap-2.5 border border-[#292B2D]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B87348]">
                <Info className="h-4 w-4 shrink-0" />
                <span>Transparência sobre os sistemas ERP</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#D9DDE0]">
                Os sistemas ERP comercializados atualmente são fornecidos por{' '}
                <strong className="text-white">plataforma parceira</strong>. A CS22 atua na
                comercialização, configuração e implantação conforme as funcionalidades
                disponibilizadas pelo fornecedor — não se trata de software desenvolvido
                integralmente pela CS22 nem de modelo white label integral. Todos os recursos do
                plano escolhido são confirmados antes da contratação.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. UNIDADE 01 · B — DESENVOLVIMENTO DE SOLUÇÕES DIGITAIS SOB DEMANDA */}
      <section id="desenvolvimento" className="scroll-mt-24 bg-[#F5F6F7] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B87348]">
              <Layers className="h-4 w-4" />
              <span>Unidade 01 · Engenharia e Desenvolvimento Sob Demanda</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#292B2D] text-balance">
              Desenvolvimento de soluções digitais exclusivas
            </h2>
            <p className="text-sm sm:text-base text-[#292B2D]/80 leading-relaxed">
              Diferente da implantação de ERP pronto, aqui concebemos e desenvolvemos projetos
              digitais sob encomenda para digitalizar processos, vendas e ferramentas próprias da
              sua empresa.
            </p>
          </div>

          {/* Starting prices grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {CUSTOM_DEV_SERVICES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between rounded-2xl bg-white p-6 border border-[#D9DDE0] hover:border-[#3978B9]/55 transition-all duration-200 hover:-translate-y-0.5 ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="text-xs font-semibold text-[#3978B9] mb-2">
                    Desenvolvimento sob demanda
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#292B2D] mb-2">
                    {item.name}
                  </h3>
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#B87348] mb-3 tabular-nums">
                    {item.startingPrice}
                  </div>
                  <p className="text-sm leading-relaxed text-[#292B2D]/80 mb-4">{item.summary}</p>
                </div>

                <div className="pt-4 border-t border-[#D9DDE0] space-y-3">
                  <p className="text-xs text-[#292B2D]/70">{item.scopeNote}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        `Olá, equipe CS22! Gostaria de solicitar orçamento para: ${item.name} (${item.startingPrice}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 rounded-lg bg-[#292B2D] hover:bg-[#3978B9] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Solicitar orçamento</span>
                      <ArrowUpRight className="h-3.5 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectOffering(item.id)}
                      className="inline-flex items-center min-h-[38px] px-3.5 py-2 rounded-lg border border-[#D9DDE0] text-xs font-medium text-[#292B2D] hover:border-[#292B2D]/40 transition-colors cursor-pointer"
                    >
                      Incluir no briefing
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Application possibilities + 8-step lifecycle + transparent conditions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 rounded-2xl bg-white border border-[#D9DDE0] p-6 sm:p-7 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#3978B9] mb-1">
                  Possibilidades de projetos sob encomenda
                </div>
                <h3 className="font-display text-lg font-bold text-[#292B2D]">
                  Exemplos do que pode ser projetado para sua empresa
                </h3>
                <p className="text-xs sm:text-sm text-[#292B2D]/75 mt-1">
                  Os itens abaixo representam possibilidades de projetos sob medida — não são
                  funcionalidades pré-prontas de prateleira.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {DEV_EXAMPLE_POSSIBILITIES.map((example) => (
                  <li
                    key={example}
                    className="flex items-center gap-2 text-sm text-[#292B2D] py-1.5 border-b border-[#D9DDE0]/60"
                  >
                    <Check aria-hidden="true" className="h-4 w-4 text-[#3978B9] shrink-0" />
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-white border border-[#D9DDE0] p-6 sm:p-7 space-y-5">
              <div>
                <div className="text-xs font-semibold text-[#B87348] mb-1">
                  Etapas de projeto & Condições transparentes
                </div>
                <h3 className="font-display text-lg font-bold text-[#292B2D]">
                  Como nasce cada projeto digital
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {DEV_LIFECYCLE_STEPS.map((step, index) => (
                  <div
                    key={step}
                    className="rounded-xl bg-[#F5F6F7] border border-[#D9DDE0] p-3 text-xs"
                  >
                    <span className="font-mono font-semibold text-[#3978B9] block mb-1 tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="font-medium text-[#292B2D] leading-snug block">{step}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#F5F6F7] border border-[#D9DDE0] p-4 text-xs leading-relaxed text-[#292B2D]/80">
                <strong className="text-[#292B2D]">Condições de escopo:</strong> Valores iniciais
                são referências de partida e não representam funcionalidades ilimitadas. Itens como
                hospedagem, domínio, manutenção, suporte ou integrações não são presumidos como
                inclusos — são definidos e apresentados de acordo com o escopo contratado.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
