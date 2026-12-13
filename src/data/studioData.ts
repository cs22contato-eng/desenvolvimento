export const BRAND_ASSETS = {
  iconMark: '/assets/aistudio/WhatsApp_Image_2026-11-20_at_23.47.17_7b9a96a4.jpeg',
  fullWordmark: '/assets/aistudio/WhatsApp_Image_2026-11-20_at_23.47.16__1__d4378a43.jpeg',
  email: 'cs22.contato@gmail.com',
  whatsappNumber: '5518991621455',
  whatsappDisplay: '(18) 99162-1455',
  slogan: 'Tecnologia que impulsiona negócios.',
} as const;

export type BusinessUnitKey = 'sistemas' | 'gestao';
export type ServicePillarKey = 'erp-crm' | 'desenvolvimento' | 'gestao';

export interface BusinessUnitOverview {
  id: BusinessUnitKey;
  code: string;
  title: string;
  subtitle: string;
  positioning: string;
  pillars: {
    label: string;
    detail: string;
  }[];
  boundaryNote: string;
}

export interface BusinessProblem {
  id: string;
  unitTag: string;
  title: string;
  description: string;
  solutionPath: string;
  targetAnchor: string;
}

export interface ErpPlan {
  id: string;
  name: string;
  monthlyPrice: string;
  implementationFee: string;
  summary: string;
  notes: string[];
  highlighted?: boolean;
}

export interface CustomDevItem {
  id: string;
  name: string;
  startingPrice: string;
  summary: string;
  scopeNote: string;
}

export interface ManagementPlan {
  id: string;
  letter: string;
  name: string;
  price: string;
  billingCycle: string;
  summary: string;
  deliverables: string[];
  highlighted?: boolean;
}

export interface ContractingStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  category: 'Sistemas & Desenvolvimento' | 'Gestão & Contratação';
  question: string;
  answer: string;
}

export const BUSINESS_UNITS: BusinessUnitOverview[] = [
  {
    id: 'sistemas',
    code: 'Unidade 01',
    title: 'Sistemas e Desenvolvimento Digital',
    subtitle: 'Organização operacional, sistemas de gestão e software sob demanda',
    positioning:
      'A CS22 desenvolve e implementa soluções digitais para empresas que desejam modernizar processos, organizar operações, digitalizar serviços e aproveitar melhor a tecnologia.',
    pillars: [
      {
        label: 'Sistemas ERP & CRM',
        detail: 'Comercialização, configuração e implantação de plataforma parceira',
      },
      {
        label: 'Desenvolvimento Sob Demanda',
        detail: 'Sites, lojas virtuais, catálogos, mini aplicativos e projetos personalizados',
      },
      {
        label: 'Implantação Estruturada',
        detail: 'Levantamento de necessidades, definição de escopo, testes e entrega',
      },
    ],
    boundaryNote:
      'Separação clara entre revenda/implantação de sistemas parceiros e desenvolvimento exclusivo sob demanda.',
  },
  {
    id: 'gestao',
    code: 'Unidade 02',
    title: 'Gestão e Inteligência Empresarial',
    subtitle: 'Leitura de números, indicadores e direcionamento estratégico',
    positioning:
      'A CS22 ajuda empresas a compreender melhor seus números, identificar gargalos, organizar indicadores e tomar decisões com mais clareza.',
    pillars: [
      {
        label: 'Diagnóstico Empresarial',
        detail: 'Avaliação inicial de indicadores, gargalos e relatório gerencial',
      },
      {
        label: 'Acompanhamento de Gestão',
        detail: 'Análise mensal, plano de ação, metas e reunião de até 90 minutos',
      },
      {
        label: 'Gestão Acompanhada',
        detail: 'Duas reuniões mensais, revisão contínua e suporte remoto no escopo',
      },
    ],
    boundaryNote:
      'Atuação analítica e orientativa — não substitui contabilidade nem executa rotinas administrativas ou financeiras.',
  },
];

export const BUSINESS_PROBLEMS: BusinessProblem[] = [
  {
    id: 'operacao-descentralizada',
    unitTag: 'Unidade 01 · Sistemas ERP & CRM',
    title: 'Operação espalhada em planilhas e controles paralelos',
    description:
      'Dificuldade para consolidar vendas, financeiro e cadastro de clientes em um único ambiente confiável.',
    solutionPath: 'Estruturação com sistema ERP parceiro ou CRM sob consulta',
    targetAnchor: '#sistemas-erp',
  },
  {
    id: 'presenca-digital-limitada',
    unitTag: 'Unidade 01 · Desenvolvimento Digital',
    title: 'Serviços pouco digitalizados e processos manuais lentos',
    description:
      'Necessidade de digitalizar atendimento, catálogo de produtos, cálculos comerciais ou fluxos internos específicos.',
    solutionPath: 'Sites, catálogos, lojas virtuais e ferramentas digitais sob demanda',
    targetAnchor: '#desenvolvimento',
  },
  {
    id: 'decisao-sem-clareza',
    unitTag: 'Unidade 02 · Gestão Empresarial',
    title: 'Falta de clareza sobre margens, gargalos e indicadores',
    description:
      'Dados existem na empresa, mas não são interpretados de forma estruturada para orientar metas e prioridades.',
    solutionPath: 'Diagnóstico Empresarial e acompanhamento mensal de indicadores',
    targetAnchor: '#gestao',
  },
  {
    id: 'metas-sem-cadencia',
    unitTag: 'Unidade 02 · Inteligência de Gestão',
    title: 'Planos de ação que não saem do papel no dia a dia',
    description:
      'Ausência de rotina gerencial recorrente para revisar números, ajustar rotas e acompanhar objetivos.',
    solutionPath: 'Acompanhamento de Gestão e Gestão Acompanhada com reuniões periódicas',
    targetAnchor: '#gestao',
  },
];

export const ERP_PLANS: ErpPlan[] = [
  {
    id: 'erp-financeiro',
    name: 'ERP Financeiro',
    monthlyPrice: 'R$ 119,90/mês',
    implementationFee: 'Implantação: R$ 99',
    summary:
      'Plano de entrada da plataforma parceira para organização financeira e controle empresarial básico.',
    notes: [
      'Comercialização e configuração pela CS22',
      'Funcionalidades definidas pelo fornecedor da plataforma',
      'Treinamento adicional opcional: R$ 79',
    ],
  },
  {
    id: 'erp-essencial',
    name: 'ERP Essencial',
    monthlyPrice: 'R$ 139,90/mês',
    implementationFee: 'Implantação: R$ 149',
    summary:
      'Plano intermediário da plataforma parceira para empresas que buscam maior organização operacional.',
    notes: [
      'Comercialização e configuração pela CS22',
      'Escopo e módulos confirmados conforme o plano do fornecedor',
      'Treinamento adicional opcional: R$ 79',
    ],
    highlighted: true,
  },
  {
    id: 'erp-especializado',
    name: 'ERP Especializado',
    monthlyPrice: 'R$ 169,90/mês',
    implementationFee: 'Implantação: R$ 199',
    summary:
      'Plano avançado da plataforma parceira destinado a operações que demandam configuração ampliada.',
    notes: [
      'Comercialização e configuração pela CS22',
      'Recursos validados antes da contratação conforme fornecedor',
      'Treinamento adicional opcional: R$ 79',
    ],
  },
];

export const CUSTOM_DEV_SERVICES: CustomDevItem[] = [
  {
    id: 'site-institucional',
    name: 'Site institucional',
    startingPrice: 'A partir de R$ 1.500',
    summary:
      'Apresentação profissional da empresa com estrutura clara, responsiva e orientada ao contato comercial.',
    scopeNote: 'Valor inicial de referência. Escopo final definido após levantamento.',
  },
  {
    id: 'loja-virtual',
    name: 'Loja virtual',
    startingPrice: 'A partir de R$ 1.299',
    summary:
      'Estrutura digital para comercialização de produtos com organização de vitrine e jornada de pedido.',
    scopeNote: 'Condições de hospedagem, domínio e recursos definidas em proposta.',
  },
  {
    id: 'catalogo-digital',
    name: 'Catálogo digital',
    startingPrice: 'A partir de R$ 1.299',
    summary:
      'Exposição organizada de produtos ou serviços para agilizar consultas de clientes e equipe comercial.',
    scopeNote: 'Estrutura dimensionada conforme volume e necessidades do negócio.',
  },
  {
    id: 'mini-aplicativos',
    name: 'Mini aplicativos e ferramentas digitais',
    startingPrice: 'A partir de R$ 1.299',
    summary:
      'Aplicações enxutas sob medida para apoiar processos internos, cálculos, consultas ou atendimentos.',
    scopeNote: 'Desenvolvidas sob demanda a partir de requisitos validados.',
  },
  {
    id: 'projetos-personalizados',
    name: 'Projetos digitais personalizados',
    startingPrice: 'Sob orçamento',
    summary:
      'Soluções exclusivas projetadas após análise de viabilidade técnica, regras operacionais e metas do cliente.',
    scopeNote: 'Orçamento fechado mediante escopo, prazo e entregáveis aprovados.',
  },
];

export const DEV_EXAMPLE_POSSIBILITIES: string[] = [
  'Calculadoras empresariais',
  'Ferramentas internas',
  'Sistemas de consulta',
  'Formulários inteligentes',
  'Painéis de controle',
  'Aplicações para organização de processos',
  'Soluções digitais personalizadas',
];

export const DEV_LIFECYCLE_STEPS: string[] = [
  'Levantamento de necessidades',
  'Definição de escopo',
  'Análise de viabilidade',
  'Orçamento',
  'Aprovação',
  'Desenvolvimento',
  'Testes',
  'Entrega',
];

export const MANAGEMENT_PLANS: ManagementPlan[] = [
  {
    id: 'diagnostico-empresarial',
    letter: 'A',
    name: 'Diagnóstico Empresarial',
    price: 'R$ 497',
    billingCycle: 'pagamento único',
    summary:
      'Leitura estruturada inicial para enxergar onde estão os principais gargalos e oportunidades do negócio.',
    deliverables: [
      'Análise das informações fornecidas pelo cliente',
      'Identificação de gargalos e oportunidades',
      'Avaliação inicial de indicadores',
      'Relatório gerencial',
      'Recomendações iniciais',
    ],
  },
  {
    id: 'acompanhamento-gestao',
    letter: 'B',
    name: 'Acompanhamento de Gestão',
    price: 'R$ 697/mês',
    billingCycle: 'recorrência mensal',
    summary:
      'Rotina mensal de análise gerencial, acompanhamento de indicadores e direcionamento de metas.',
    deliverables: [
      'Análise mensal do negócio',
      'Acompanhamento de indicadores',
      'Relatório gerencial',
      'Uma reunião mensal de até 90 minutos',
      'Plano de ação',
      'Metas e direcionamento',
    ],
    highlighted: true,
  },
  {
    id: 'gestao-acompanhada',
    letter: 'C',
    name: 'Gestão Acompanhada',
    price: 'R$ 897/mês',
    billingCycle: 'recorrência mensal',
    summary:
      'Acompanhamento mais próximo com revisões frequentes de metas, plano de ação e suporte remoto no escopo.',
    deliverables: [
      'Todos os itens do Acompanhamento de Gestão',
      'Duas reuniões mensais',
      'Acompanhamento de metas',
      'Revisão do plano de ação',
      'Análise mais frequente',
      'Suporte remoto dentro do escopo contratado',
    ],
  },
];

export const MANAGEMENT_EXPLICIT_LIMITS: string[] = [
  'Lançamentos financeiros',
  'Pagamentos e transferências',
  'Cobranças',
  'Compras',
  'Contabilidade',
  'Execução de rotinas administrativas',
  'Gestão operacional de funcionários',
  'Responsabilidade pela execução das decisões do cliente',
];

export const CONTRACTING_METHODOLOGY: ContractingStep[] = [
  {
    number: '01',
    title: 'Contato inicial',
    description: 'Primeiro atendimento pelo WhatsApp ou formulário para registrar sua demanda.',
  },
  {
    number: '02',
    title: 'Identificação da necessidade',
    description: 'Mapeamos se a demanda envolve ERP/CRM, desenvolvimento sob medida ou gestão.',
  },
  {
    number: '03',
    title: 'Entendimento do negócio',
    description: 'Compreendemos a operação atual, prioridades e objetivos práticos da empresa.',
  },
  {
    number: '04',
    title: 'Análise técnica ou gerencial',
    description: 'Avaliamos viabilidade, requisitos de sistema ou estrutura de indicadores.',
  },
  {
    number: '05',
    title: 'Definição da solução',
    description: 'Estruturamos o formato adequado com entregas, prazos e limites explícitos.',
  },
  {
    number: '06',
    title: 'Apresentação da proposta',
    description: 'Valores, condições comerciais, escopo e responsabilidades formalizados com clareza.',
  },
  {
    number: '07',
    title: 'Aprovação e contratação',
    description: 'Validação pelo cliente das condições e do cronograma acordado.',
  },
  {
    number: '08',
    title: 'Implantação ou início do acompanhamento',
    description: 'Início da configuração do sistema, desenvolvimento do projeto ou diagnóstico gerencial.',
  },
  {
    number: '09',
    title: 'Entrega e suporte conforme contrato',
    description: 'Validação final, entrega formal e continuidade dentro do escopo contratado.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-sistemas-personalizados',
    category: 'Sistemas & Desenvolvimento',
    question: 'A CS22 desenvolve sistemas personalizados?',
    answer:
      'Sim. Dentro da unidade Sistemas e Desenvolvimento Digital, desenvolvemos sites institucionais, lojas virtuais, catálogos digitais, mini aplicativos e projetos digitais personalizados sob demanda, sempre após levantamento de necessidades, análise de viabilidade e aprovação de escopo.',
  },
  {
    id: 'faq-comercializa-erp',
    category: 'Sistemas & Desenvolvimento',
    question: 'A CS22 comercializa ERP?',
    answer:
      'Sim. Atuamos na comercialização, configuração e implantação dos planos ERP Financeiro (R$ 119,90/mês), ERP Essencial (R$ 139,90/mês) e ERP Especializado (R$ 169,90/mês), além de CRM sob consulta. Os sistemas ERP são fornecidos por plataforma parceira, seguindo as funcionalidades disponibilizadas pelo fornecedor.',
  },
  {
    id: 'faq-erp-vs-crm',
    category: 'Sistemas & Desenvolvimento',
    question: 'Qual a diferença entre ERP e CRM?',
    answer:
      'O ERP concentra a organização e o controle operacional e financeiro da empresa, enquanto o CRM é voltado ao relacionamento e acompanhamento comercial com clientes e oportunidades. Na etapa de análise de necessidade, avaliamos qual solução ou combinação faz sentido para a sua operação.',
  },
  {
    id: 'faq-implantacao',
    category: 'Sistemas & Desenvolvimento',
    question: 'Como funciona a implantação?',
    answer:
      'Nos planos de ERP, a implantação possui taxa única conforme o plano escolhido (R$ 99 no Financeiro, R$ 149 no Essencial e R$ 199 no Especializado) e cobre configuração inicial e colocação em uso dentro das funcionalidades da plataforma parceira. Treinamentos adicionais podem ser contratados por R$ 79.',
  },
  {
    id: 'faq-ferramenta-exclusiva',
    category: 'Sistemas & Desenvolvimento',
    question: 'É possível desenvolver uma ferramenta exclusiva?',
    answer:
      'Sim. Caso uma ferramenta pronta não atenda à regra específica do seu negócio, estruturamos um projeto exclusivo — como calculadoras empresariais, ferramentas internas, painéis de controle ou sistemas de consulta — mediante levantamento técnico e orçamento sob medida.',
  },
  {
    id: 'faq-calculo-orcamento',
    category: 'Sistemas & Desenvolvimento',
    question: 'Como é calculado o orçamento de um projeto?',
    answer:
      'Os valores iniciais (como a partir de R$ 1.500 para site institucional ou a partir de R$ 1.299 para loja virtual, catálogo digital e mini aplicativos) servem como ponto de partida. O orçamento final é definido após levantamento de necessidades, definição de escopo e análise de viabilidade, considerando exatamente o que será entregue.',
  },
  {
    id: 'faq-mensalidade',
    category: 'Gestão & Contratação',
    question: 'O que está incluído na mensalidade?',
    answer:
      'Depende do serviço contratado. Nos planos de ERP, a mensalidade refere-se ao plano da plataforma parceira escolhido. Nos planos de Gestão (R$ 697/mês ou R$ 897/mês), cobre análise mensal, relatórios, reuniões e plano de ação conforme o pacote. Em desenvolvimento sob demanda, itens como hospedagem, domínio, manutenção ou suporte não são presumidos e constam apenas se contratados em proposta.',
  },
  {
    id: 'faq-rotina-financeira',
    category: 'Gestão & Contratação',
    question: 'A CS22 executa a rotina financeira da empresa?',
    answer:
      'Não. A unidade de Gestão e Inteligência Empresarial não é escritório contábil, BPO operacional ou departamento financeiro terceirizado. Não realizamos lançamentos, pagamentos, transferências, cobranças, compras ou rotinas administrativas. O cliente fornece os dados e executa as decisões, enquanto a CS22 analisa, interpreta, orienta e acompanha.',
  },
  {
    id: 'faq-diagnostico-vs-acompanhamento',
    category: 'Gestão & Contratação',
    question: 'Qual a diferença entre diagnóstico e acompanhamento de gestão?',
    answer:
      'O Diagnóstico Empresarial (R$ 497, pagamento único) entrega uma fotografia inicial com análise de dados, identificação de gargalos, avaliação de indicadores, relatório gerencial e recomendações. Já o Acompanhamento de Gestão (R$ 697/mês) e a Gestão Acompanhada (R$ 897/mês) mantêm análise contínua, reuniões mensais, plano de ação e revisão recorrente de metas.',
  },
  {
    id: 'faq-suporte',
    category: 'Gestão & Contratação',
    question: 'Como funciona o suporte?',
    answer:
      'O suporte funciona estritamente conforme o contrato e o serviço contratado: nos sistemas ERP segue as condições da plataforma e implantação acordada; em desenvolvimento sob demanda é definido em proposta; e na Gestão Acompanhada inclui suporte remoto dentro do escopo gerencial contratado.',
  },
];
