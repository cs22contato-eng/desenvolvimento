import { useRef, useState } from 'react';
import { ArrowRight, BarChart3, Code2, Layers, MessageCircle, Server } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BRAND_ASSETS, BUSINESS_UNITS, BusinessUnitKey } from '../data/studioData';
import { buildWhatsAppUrl } from '../utils/projectEstimator';

const WHATSAPP_HERO_URL = buildWhatsAppUrl(
  'Olá, equipe CS22! Gostaria de entender qual solução atende melhor minha empresa.'
);

export function HeroSection() {
  const [activeUnitId, setActiveUnitId] = useState<BusinessUnitKey>('sistemas');
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const panelDepthY = useTransform(scrollYProgress, [0, 1], [0, -20]);

  const activeUnit =
    BUSINESS_UNITS.find((unit) => unit.id === activeUnitId) ?? BUSINESS_UNITS[0];

  const handleScrollToPlans = () => {
    const target = document.getElementById('planos');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="topo"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F6F7] border-b border-[#D9DDE0]"
    >
      {/* Subtle geometric grid & cool technological depth */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[520px] rounded-full bg-gradient-to-br from-[#3978B9]/12 via-[#B87348]/8 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Institutional positioning & conversion action */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-semibold tracking-wide text-[#B87348] mb-4"
            >
              CS22 · {BRAND_ASSETS.slogan}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-tight text-[#292B2D] text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.1] text-balance mb-6"
            >
              Sistemas, desenvolvimento digital e{' '}
              <span className="text-[#3978B9]">inteligência de gestão</span> para estruturar o
              seu negócio.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg leading-relaxed text-[#292B2D]/80 max-w-xl mb-8"
            >
              Concebemos, estruturamos, implementamos e acompanhamos soluções que conectam
              tecnologia, sistemas empresariais e análise de indicadores para melhorar a organização
              e o funcionamento das empresas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href={WHATSAPP_HERO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 rounded-lg bg-[#3978B9] hover:bg-[#2B5E94] text-white text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3978B9]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Solicitar orçamento no WhatsApp</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={handleScrollToPlans}
                className="inline-flex items-center justify-center min-h-[46px] px-5 py-3 rounded-lg border border-[#D9DDE0] bg-white/90 hover:bg-white hover:border-[#292B2D]/30 text-[#292B2D] text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292B2D]"
              >
                Ver planos e preços
              </button>
            </motion.div>

            {/* Unboxed metadata separator strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 pt-6 border-t border-[#D9DDE0] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#292B2D]/75"
            >
              <span className="font-semibold text-[#292B2D]">Unidade 01: Sistemas & Desenvolvimento</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="font-semibold text-[#292B2D]">Unidade 02: Gestão & Inteligência</span>
            </motion.div>
          </div>

          {/* Right column: Interactive Glassmorphism Unit Architecture Switcher */}
          <motion.div
            style={{ y: panelDepthY }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="rounded-2xl border border-[#D9DDE0] glass-panel shadow-[0_20px_50px_rgba(41,43,45,0.08)] overflow-hidden">
              {/* Official CS22 logo plate on native black */}
              <div className="bg-black px-5 py-3.5 flex items-center justify-between gap-4 border-b border-white/10">
                <img
                  src={BRAND_ASSETS.fullWordmark}
                  alt="CS22 Tecnologia que impulsiona negócios"
                  referrerPolicy="no-referrer"
                  className="h-8 sm:h-9 w-auto object-contain object-left"
                />
                <span className="text-xs font-medium text-[#D9DDE0] whitespace-nowrap shrink-0">
                  Estrutura Empresarial
                </span>
              </div>

              {/* Unit switcher tabs */}
              <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-[#D9DDE0] bg-white/60">
                <div
                  role="tablist"
                  aria-label="Unidades de atuação CS22"
                  className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[#EAECEF]"
                >
                  {BUSINESS_UNITS.map((unit) => {
                    const isSelected = unit.id === activeUnitId;
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveUnitId(unit.id)}
                        className={`px-3 py-2 rounded-md text-xs font-semibold transition-all duration-150 whitespace-nowrap truncate cursor-pointer ${
                          isSelected
                            ? 'bg-white text-[#292B2D] shadow-xs'
                            : 'text-[#292B2D]/70 hover:text-[#292B2D]'
                        }`}
                      >
                        {unit.code} · {unit.id === 'sistemas' ? 'Sistemas & Digital' : 'Gestão & Dados'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active unit overview body */}
              <div className="p-5 sm:p-6 space-y-5 bg-white/90">
                <div>
                  <div className="text-xs font-semibold text-[#3978B9] mb-1">
                    {activeUnit.code}
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#292B2D]">
                    {activeUnit.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#292B2D]/75 mt-1.5 leading-relaxed">
                    {activeUnit.positioning}
                  </p>
                </div>

                {/* 3 structural pillars */}
                <div className="space-y-2.5">
                  {activeUnit.pillars.map((pillar, index) => (
                    <div
                      key={pillar.label}
                      className="flex items-start justify-between gap-3 px-3.5 py-3 rounded-xl border border-[#D9DDE0] bg-[#F5F6F7]/75 hover:border-[#3978B9]/45 transition-colors"
                    >
                      <div className="flex items-start gap-2.5">
                        {activeUnit.id === 'sistemas' ? (
                          index === 0 ? (
                            <Server className="h-4 w-4 text-[#3978B9] shrink-0 mt-0.5" />
                          ) : index === 1 ? (
                            <Code2 className="h-4 w-4 text-[#B87348] shrink-0 mt-0.5" />
                          ) : (
                            <Layers className="h-4 w-4 text-[#292B2D] shrink-0 mt-0.5" />
                          )
                        ) : (
                          <BarChart3 className="h-4 w-4 text-[#3978B9] shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="text-xs sm:text-sm font-semibold text-[#292B2D]">
                            {pillar.label}
                          </div>
                          <div className="text-xs text-[#292B2D]/75 mt-0.5">{pillar.detail}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Boundary / clarity note */}
                <div className="rounded-xl bg-[#292B2D] text-[#F5F6F7] px-4 py-3 text-xs leading-relaxed border border-[#292B2D]">
                  <span className="font-semibold text-[#B87348]">Clareza de escopo: </span>
                  {activeUnit.boundaryNote}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
