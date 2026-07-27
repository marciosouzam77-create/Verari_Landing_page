export type PlanType = "Start" | "Pro" | "Premium";
export type BillingCycle = "monthly" | "annual";

export interface PlanDetail {
  id: PlanType;
  name: string;
  badge: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number; // calculated with 20% discount (e.g. 77.60, 157.60, 237.60)
  popular?: boolean;
  messagesQuota: string;
  storageQuota?: string;
  boxLimit: string;
  features: string[];
  multiStoreDiscounts?: { stores: string; discount: string }[];
  ctaText: string;
}

export interface Subscription {
  id: string;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  plan: PlanType;
  billingCycle: BillingCycle;
  amount: number;
  status: "Ativa" | "Teste Grátis" | "Pendente" | "Cancelada";
  createdAt: string;
  renewalDate: string;
  stripeSessionId: string;
}

export interface DemoLead {
  id: string;
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  boxCount: number;
  challenge: string;
  status: "Novo Lead" | "Em Atendimento" | "Demonstração Agendada" | "Convertido";
  createdAt: string;
}

export interface SystemStats {
  mrr: number;
  activeSubscriptionsCount: number;
  totalSubscriptionsCount: number;
  totalDemoLeads: number;
  conversionRate: string;
  whatsappNumber: string;
  officialWebsite: string;
}

export interface StripeCheckoutPayload {
  plan: PlanType;
  billingCycle: BillingCycle;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
}
