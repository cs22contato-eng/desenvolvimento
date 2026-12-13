import { FAQ_ITEMS, FaqItem, ServicePillarKey } from '../data/studioData';

export interface ServiceOfferingOption {
  id: string;
  pillar: ServicePillarKey;
  label: string;
  priceLabel: string;
  secondaryLabel: string;
  scopeNote: string;
}

export const SERVICE_PILLAR_LABELS: Record<ServicePillarKey, string> = {
  'erp-crm': 'Sistemas ERP e CRM (Plataforma Parceira)',
  desenvolvimento: 'Desenvolvimento de Soluções Digitais',
  gestao: 'Gestão e Inteligência Empresarial',
};

export const SERVICE_OFFERING_OPTIONS: ServiceOfferingOption[] = [
  {
    id: 'erp-financeiro',
    pillar: 'erp-crm',
    label: 'ERP Financeiro',
    priceLabel: 'R$ 119,90/mês',
    secondaryLabel: 'Implantação: R$ 99',
    scopeNote: 'Plataforma parceira configurada pela CS22 · Treinamento adicional opcional: R$ 79.',
  },
  {
    id: 'erp-essencial',
    pillar: 'erp-crm',
    label: 'ERP Essencial',
    priceLabel: 'R$ 139,90/mês',
    secondaryLabel: 'Implantação: R$ 149',
    scopeNote: 'Plataforma parceira configurada pela CS22 · Treinamento adicional opcional: R$ 79.',
  },
  {
    id: 'erp-especializado',
    pillar: 'erp-crm',
    label: 'ERP Especializado',
    priceLabel: 'R$ 169,90/mês',
    secondaryLabel: 'Implantação: R$ 199',
    scopeNote: 'Plataforma parceira configurada pela CS22 · Treinamento adicional opcional: R$ 79.',
  },
  {
    id: 'crm-consulta',
    pillar: 'erp-crm',
    label: 'CRM',
    priceLabel: 'Sob consulta',
    secondaryLabel: 'Avaliação conforme necessidade',
    scopeNote: 'Análise da jornada comercial da empresa antes da definição de proposta.',
  },
  {
    id: 'site-institucional',
    pillar: 'desenvolvimento',
    label: 'Site institucional',
    priceLabel: 'A partir de R$ 1.500',
    secondaryLabel: 'Sob demanda e escopo fechado',
    scopeNote: 'Inclui levantamento, definição de escopo, análise de viabilidade, testes e entrega.',
  },
  {
    id: 'loja-virtual',
    pillar: 'desenvolvimento',
    label: 'Loja virtual',
    priceLabel: 'A partir de R$ 1.299',
    secondaryLabel: 'Sob demanda e escopo fechado',
    scopeNote: 'Hospedagem, domínio, manutenção ou suporte definidos conforme proposta.',
  },
  {
    id: 'catalogo-digital',
    pillar: 'desenvolvimento',
    label: 'Catálogo digital',
    priceLabel: 'A partir de R$ 1.299',
    secondaryLabel: 'Sob demanda e escopo fechado',
    scopeNote: 'Estrutura dimensionada após levantamento de requisitos.',
  },
  {
    id: 'mini-aplicativos',
    pillar: 'desenvolvimento',
    label: 'Mini aplicativos e ferramentas digitais',
    priceLabel: 'A partir de R$ 1.299',
    secondaryLabel: 'Sob demanda e escopo fechado',
    scopeNote: 'Ferramentas exclusivas desenvolvidas mediante viabilidade e escopo aprovado.',
  },
  {
    id: 'projetos-personalizados',
    pillar: 'desenvolvimento',
    label: 'Projetos digitais personalizados',
    priceLabel: 'Sob orçamento',
    secondaryLabel: 'Análise técnica prévia',
    scopeNote: 'Escopo, prazo, entregas e condições definidos em proposta formal.',
  },
  {
    id: 'diagnostico-empresarial',
    pillar: 'gestao',
    label: 'Diagnóstico Empresarial',
    priceLabel: 'R$ 497',
    secondaryLabel: 'Pagamento único',
    scopeNote: 'Análise inicial, gargalos, indicadores, relatório gerencial e recomendações.',
  },
  {
    id: 'acompanhamento-gestao',
    pillar: 'gestao',
    label: 'Acompanhamento de Gestão',
    priceLabel: 'R$ 697/mês',
    secondaryLabel: '1 reunião mensal (até 90 min)',
    scopeNote: 'Análise mensal, indicadores, relatório gerencial, plano de ação e metas.',
  },
  {
    id: 'gestao-acompanhada',
    pillar: 'gestao',
    label: 'Gestão Acompanhada',
    priceLabel: 'R$ 897/mês',
    secondaryLabel: '2 reuniões mensais + suporte remoto',
    scopeNote: 'Acompanhamento frequente dentro do escopo analítico, sem execução operacional.',
  },
];

export interface BriefingFormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  description: string;
}

export interface BriefingValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  description?: string;
}

export function getOfferingsByPillar(pillar: ServicePillarKey): ServiceOfferingOption[] {
  return SERVICE_OFFERING_OPTIONS.filter((item) => item.pillar === pillar);
}

export function getOfferingById(id: string): ServiceOfferingOption {
  return SERVICE_OFFERING_OPTIONS.find((item) => item.id === id) ?? SERVICE_OFFERING_OPTIONS[0];
}

export function filterFaqItems(
  items: FaqItem[] = FAQ_ITEMS,
  category: 'todas' | FaqItem['category'] = 'todas'
): FaqItem[] {
  if (category === 'todas') return items;
  return items.filter((item) => item.category === category);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBriefingForm(values: BriefingFormValues): {
  isValid: boolean;
  errors: BriefingValidationErrors;
} {
  const errors: BriefingValidationErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo para contato.';
  }

  if (!values.email.trim()) {
    errors.email = 'Informe um e-mail válido.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Formato de e-mail inválido. Ex.: nome@empresa.com.br';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (values.phone.trim() && (digits.length < 10 || digits.length > 13)) {
    errors.phone = 'Informe um telefone ou WhatsApp com DDD (10 a 11 dígitos).';
  }

  if (!values.description.trim() || values.description.trim().length < 12) {
    errors.description = 'Descreva brevemente a necessidade da empresa (mínimo de 12 caracteres).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export const CS22_WHATSAPP_NUMBER = '5518991621455';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CS22_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppMessage(params: {
  offering: ServiceOfferingOption;
  includeTraining?: boolean;
  values?: Partial<BriefingFormValues>;
}): string {
  const { offering, includeTraining, values } = params;
  const lines = [
    'Olá, equipe CS22! Gostaria de solicitar atendimento comercial.',
    `• Frente: ${SERVICE_PILLAR_LABELS[offering.pillar]}`,
    `• Opção: ${offering.label} (${offering.priceLabel})`,
  ];

  if (offering.pillar === 'erp-crm' && offering.secondaryLabel) {
    lines.push(`• Condição inicial: ${offering.secondaryLabel}`);
  }
  if (offering.pillar === 'erp-crm' && includeTraining) {
    lines.push('• Adicional: Treinamento adicional (R$ 79)');
  }
  if (values?.name?.trim()) {
    lines.push(`• Nome: ${values.name.trim()}`);
  }
  if (values?.company?.trim()) {
    lines.push(`• Empresa: ${values.company.trim()}`);
  }
  if (values?.email?.trim()) {
    lines.push(`• E-mail: ${values.email.trim()}`);
  }
  if (values?.phone?.trim()) {
    lines.push(`• Telefone: ${values.phone.trim()}`);
  }
  if (values?.description?.trim()) {
    lines.push(`• Necessidade: ${values.description.trim()}`);
  }

  return lines.join('\n');
}
