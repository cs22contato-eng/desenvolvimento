import { Mail, MessageCircle } from 'lucide-react';
import { BRAND_ASSETS } from '../data/studioData';
import { buildWhatsAppUrl } from '../utils/projectEstimator';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, equipe CS22! Gostaria de conversar sobre as soluções da empresa.'
  );

  return (
    <footer className="bg-black text-[#D9DDE0] border-t border-[#292B2D]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10 items-start">
          {/* Official horizontal CS22 logo on pure black background */}
          <div className="md:col-span-5 space-y-4">
            <img
              src={BRAND_ASSETS.fullWordmark}
              alt="CS22 Tecnologia que impulsiona negócios"
              referrerPolicy="no-referrer"
              className="h-12 sm:h-14 w-auto object-contain object-left"
            />
            <p className="text-sm leading-relaxed text-[#D9DDE0]/75 max-w-sm">
              CS22 — {BRAND_ASSETS.slogan} Soluções que conectam sistemas, desenvolvimento digital e
              inteligência de gestão empresarial.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-white">Unidades e Navegação</div>
            <ul className="space-y-2 text-sm text-[#D9DDE0]/75">
              <li>
                <a href="#unidades" className="hover:text-[#3978B9] transition-colors">
                  Unidades CS22
                </a>
              </li>
              <li>
                <a href="#sistemas-erp" className="hover:text-[#3978B9] transition-colors">
                  Sistemas ERP e CRM
                </a>
              </li>
              <li>
                <a href="#desenvolvimento" className="hover:text-[#3978B9] transition-colors">
                  Desenvolvimento Sob Demanda
                </a>
              </li>
              <li>
                <a href="#gestao" className="hover:text-[#3978B9] transition-colors">
                  Gestão e Inteligência Empresarial
                </a>
              </li>
              <li>
                <a href="#planos" className="hover:text-[#3978B9] transition-colors">
                  Planos, Contratação e FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold text-white">Contato comercial</div>
            <div className="flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#3978B9] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#B87348] shrink-0" />
                <span>WhatsApp {BRAND_ASSETS.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${BRAND_ASSETS.email}`}
                className="inline-flex items-center gap-2 text-sm text-[#D9DDE0]/80 hover:text-[#3978B9] transition-colors break-all"
              >
                <Mail className="h-4 w-4 text-[#B87348] shrink-0" />
                <span>{BRAND_ASSETS.email}</span>
              </a>
            </div>
            <p className="text-xs text-[#D9DDE0]/55">
              Atendimento para análise de necessidade, proposta técnica e contratação.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#D9DDE0]/55">
          <span>© {new Date().getFullYear()} CS22. Todos os direitos reservados.</span>
          <span>CS22 — {BRAND_ASSETS.slogan}</span>
        </div>
      </div>
    </footer>
  );
}
