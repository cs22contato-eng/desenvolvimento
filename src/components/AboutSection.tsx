import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_ASSETS, BUSINESS_PROBLEMS } from '../data/studioData';

export function AboutSection() {
  return (
    <>
      {/* 1. Institutional presentation of the two units */}
      <section
        id="unidades"
        className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24 border-b border-[#D9DDE0]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-5"
            >
              <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
                Arquitetura Empresarial CS22
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#292B2D] leading-tight text-balance">
                Duas unidades especializadas que conectam tecnologia e decisão gerencial.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#292B2D]/80 max-w-2xl">
                A <strong className="font-semibold text-[#292B2D]">CS22</strong> estrutura
                soluções para melhorar a forma como as empresas funcionam. Não atuamos como simples
                criadora de sites, revenda isolada de software ou consultoria administrativa
                genérica — cada frente tem papel, escopo e entrega definidos.
              </p>

              {/* Explicit visual separation between the two units */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="#sistemas-erp"
                  className="group rounded-xl p-5 bg-[#F5F6F7] border border-[#D9DDE0] hover:border-[#3978B9] transition-colors"
                >
                  <div className="text-xs font-mono font-semibold text-[#3978B9] mb-1.5">
                    01 · Sistemas e Desenvolvimento Digital
                  </div>
                  <div className="text-sm font-bold text-[#292B2D] mb-1">
                    Tecnologia aplicada à operação
                  </div>
                  <p className="text-xs leading-relaxed text-[#292B2D]/75">
                    Implantação de sistemas ERP e CRM parceiros e desenvolvimento de soluções
                    digitais sob demanda.
                  </p>
                </a>

                <a
                  href="#gestao"
                  className="group rounded-xl p-5 bg-[#F5F6F7] border border-[#D9DDE0] hover:border-[#B87348] transition-colors"
                >
                  <div className="text-xs font-mono font-semibold text-[#B87348] mb-1.5">
                    02 · Gestão e Inteligência Empresarial
                  </div>
                  <div className="text-sm font-bold text-[#292B2D] mb-1">
                    Análise, indicadores e acompanhamento
                  </div>
                  <p className="text-xs leading-relaxed text-[#292B2D]/75">
                    Leitura dos números da empresa, diagnóstico de gargalos, planos de ação e metas
                    acompanhadas.
                  </p>
                </a>
              </div>
            </motion.div>

            {/* Official CS22 black showcase plate */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl bg-black p-6 sm:p-8 border border-[#292B2D] shadow-[0_18px_40px_rgba(41,43,45,0.14)] space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <img
                    src={BRAND_ASSETS.iconMark}
                    alt="Símbolo oficial CS22"
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="text-right">
                    <div className="text-xs font-medium text-[#D9DDE0]/70">Posicionamento</div>
                    <div className="text-sm font-semibold text-white">
                      Tecnologia e Gestão Empresarial
                    </div>
                  </div>
                </div>

                <div className="py-4 border-y border-white/10 flex items-center justify-center bg-black">
                  <img
                    src={BRAND_ASSETS.fullWordmark}
                    alt="CS22 Tecnologia que impulsiona negócios"
                    referrerPolicy="no-referrer"
                    className="w-full max-w-[340px] h-auto object-contain"
                  />
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-[#D9DDE0]">
                  Separação clara entre revenda e implantação de sistemas parceiros, desenvolvimento
                  de software exclusivo e inteligência de gestão.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Business problems that the solutions help solve */}
      <section
        id="problemas"
        className="scroll-mt-24 bg-[#F5F6F7] py-16 sm:py-20 lg:py-24 border-b border-[#D9DDE0]"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#B87348]">
              Desafios Empresariais
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#292B2D] text-balance">
              Problemas operacionais e de gestão que nossas unidades ajudam a resolver
            </h2>
            <p className="text-sm sm:text-base text-[#292B2D]/75">
              Identifique em qual cenário sua empresa se encontra para direcionar a contratação correta.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUSINESS_PROBLEMS.map((problem, idx) => (
              <motion.article
                key={problem.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl bg-white/90 p-6 sm:p-7 border border-[#D9DDE0] hover:border-[#3978B9]/50 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="text-xs font-semibold text-[#3978B9] mb-2.5">
                    {problem.unitTag}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#292B2D] mb-2.5">
                    {problem.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#292B2D]/80 mb-5">
                    {problem.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D9DDE0] flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#292B2D]">
                    Caminho indicado: <span className="text-[#292B2D]/75">{problem.solutionPath}</span>
                  </span>
                  <a
                    href={problem.targetAnchor}
                    aria-label={`Ver solução para ${problem.title}`}
                    className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-[#D9DDE0] text-[#292B2D] hover:bg-[#3978B9] hover:text-white hover:border-[#3978B9] transition-colors shrink-0"
                  >
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
