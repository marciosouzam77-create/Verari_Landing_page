import { PlanDetail } from "../types";

export const PLANS_DATA: PlanDetail[] = [
  {
    id: "Start",
    name: "START",
    badge: "COMEÇAR",
    tagline: "Tudo que você precisa para começar a organizar sua oficina.",
    monthlyPrice: 97,
    annualMonthlyPrice: 77.60,
    messagesQuota: "300 MENSAGENS/MÊS",
    boxLimit: "1 USUÁRIO",
    features: [
      "1 USUÁRIO",
      "FLUXO AUTOMÁTICO DE ATENDIMENTO (WHATSAPP)",
      "CADASTRO DE CLIENTES E VEÍCULOS",
      "ORÇAMENTO EM PDF",
      "CATÁLOGO DE ITENS E PACOTES",
    ],
    ctaText: "ESCOLHER PLANO",
  },
  {
    id: "Pro",
    name: "PRO",
    badge: "CRESCER",
    tagline: "Automatize, gerencie e faça o cliente voltar sempre.",
    monthlyPrice: 197,
    annualMonthlyPrice: 157.60,
    popular: true,
    messagesQuota: "900 MENSAGENS/MÊS",
    storageQuota: "15 GB DE FOTOS E VÍDEOS",
    boxLimit: "USUÁRIOS ILIMITADOS",
    features: [
      "TUDO DO START",
      "USUÁRIOS ILIMITADOS",
      "OS COMPLETAS (CHECK-IN → CONCLUSÃO)",
      "DASHBOARD GERENCIAL",
      "HISTÓRICO COMPLETO DO VEÍCULO",
      "ASSINATURA DIGITAL (CLIENTE + TÉCNICO)",
      "CONTROLE DE RETORNO AUTOMÁTICO DE TROCA POR KM OU PERÍODO (WHATSAPP AUTOMÁTICO)",
      "CHECKLIST DIGITAL",
    ],
    ctaText: "COMEÇAR AGORA",
  },
  {
    id: "Premium",
    name: "PREMIUM",
    badge: "ESCALAR",
    tagline: "Para oficinas em crescimento e redes de lojas.",
    monthlyPrice: 297,
    annualMonthlyPrice: 237.60,
    messagesQuota: "2.400 MENSAGENS/MÊS",
    storageQuota: "25 GB DE FOTOS E VÍDEOS",
    boxLimit: "MULTIEMPRESA",
    features: [
      "TUDO DO PRO",
      "MULTIEMPRESA",
      "TV OFICINA — FILA DE ATENDIMENTO E STATUS DOS VEÍCULOS",
      "RANKING ENTRE UNIDADES",
    ],
    multiStoreDiscounts: [
      { stores: "2 LOJAS", discount: "20%" },
      { stores: "3 A 5 LOJAS", discount: "25%" },
      { stores: "6 A 10 LOJAS", discount: "30%" },
    ],
    ctaText: "COMEÇAR AGORA",
  },
];

export const SYSTEM_FEATURES = [
  {
    id: "os",
    title: "Ordens de Serviço Digitais",
    subtitle: "Elimine o papel e transmita total transparência ao seu cliente",
    description: "Crie orçamentos em segundos, anexe fotos do estado do veículo, checklist de entrada e envie para o WhatsApp do cliente para aprovação com um único clique.",
    icon: "Wrench",
    highlights: ["Checklist com Fotos", "Aprovação via WhatsApp", "Histórico por Placa"],
    badge: "Essencial"
  },
  {
    id: "financeiro",
    title: "Gestão Financeira & DRE",
    subtitle: "Visão clara do lucro real de cada serviço executado",
    description: "Controle contas a pagar, contas a receber, cartões, PIX e fluxo de caixa diário. Saiba o ticket médio e a margem bruta de cada mecânico.",
    icon: "DollarSign",
    highlights: ["Fluxo de Caixa em Tempo Real", "Comissão de Mecânicos", "DRE Simplificado"],
    badge: "Financeiro"
  },
  {
    id: "whatsapp",
    title: "Notificações & CRM WhatsApp",
    subtitle: "Fidelize clientes e multiplique seu faturamento recorrente",
    description: "Envie mensagens automáticas de retorno de revisão, lembretes de troca de óleo, parabenização de aniversário e aviso de OS concluída.",
    icon: "MessageSquare",
    highlights: ["Confirmação de Agendamento", "Disparo de Revisão", "Aviso de OS Pronta"],
    badge: "Automação"
  },
];

export const FAQS = [
  {
    question: "Como funciona o período de teste grátis?",
    answer: "Você pode experimentar o Verari AutoSmart com suporte completo de nossos especialistas. Escolha o plano ideal para a sua oficina e comece a utilizar imediatamente.",
  },
  {
    question: "Como funciona o desconto de 20% no pagamento anual?",
    answer: "Ao selecionar a modalidade Anual, você economiza 20% em relação ao valor mensal, com cobrança unificada ou parcelada no cartão de crédito via Stripe, garantindo o menor valor mensal durante todo o período contratado.",
  },
  {
    question: "Como funciona o redirecionamento para o WhatsApp?",
    answer: "Ao solicitar a demonstração no site, seus dados são salvos em nosso sistema e um link personalizado é gerado instantaneamente para abrir o WhatsApp oficial da Verari com sua solicitação pronta.",
  },
  {
    question: "O pagamento via Stripe é seguro?",
    answer: "Sim! O Stripe é uma das maiores e mais seguras plataformas de pagamentos globais. Seus dados de cartão são criptografados com padrões bancários e nós não armazenamos informações confidenciais do cartão.",
  },
  {
    question: "Preciso instalar algo no meu computador?",
    answer: "Não! O Verari AutoSmart é 100% na nuvem. Você pode acessar de qualquer computador, notebook, tablet ou celular com acesso à internet.",
  },
];
