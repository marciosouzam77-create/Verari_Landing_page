import React, { useState } from "react";
import { PLANS_DATA } from "../data/mockData";
import { PlanType, BillingCycle } from "../types";
import { Plus, Star, ShieldCheck, ArrowRight, Lock, Cloud, Sparkles } from "lucide-react";
import { VerariLogo } from "./VerariLogo";

interface PricingSectionProps {
  onSelectPlanForStripe: (plan: PlanType, cycle: BillingCycle) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlanForStripe }) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("annual");

  return (
    <section id="planos" className="py-20 bg-slate-50 text-slate-900 relative overflow-hidden border-t border-slate-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header matching uploaded image */}
        <div className="text-center max-w-4xl mx-auto space-y-3">
          <div className="flex items-center justify-center mb-4">
            <VerariLogo size="lg" variant="light" showSubtitle={true} />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight uppercase">
            PLANOS FEITOS PARA <br className="hidden sm:inline" />
            <span className="text-emerald-600">CADA MOMENTO</span> DA SUA OFICINA
          </h2>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Escolha o plano perfeito para a sua operação. Sem fidelidade oculta e com total transparência.
          </p>

          {/* Monthly / Annual Toggle Switch */}
          <div className="pt-6 flex items-center justify-center">
            <div className="bg-slate-200/80 p-1.5 rounded-full border border-slate-300 flex items-center gap-2 shadow-inner">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2 rounded-full font-extrabold text-xs sm:text-sm transition-all cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Mensal
              </button>

              <button
                onClick={() => setBillingCycle("annual")}
                className={`relative px-6 py-2 rounded-full font-extrabold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
                  billingCycle === "annual"
                    ? "bg-emerald-600 text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>Anual</span>
                <span className="bg-emerald-100 text-emerald-800 font-black text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                  -20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Plans Cards Grid matching image exactly */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PLANS_DATA.map((plan) => {
            const isPopular = plan.popular;
            
            // Color themes per plan
            // Start: Blue | Pro: Green | Premium: Purple
            const isStart = plan.id === "Start";
            const isPro = plan.id === "Pro";
            const isPremium = plan.id === "Premium";

            let cardBorder = "border-slate-200 hover:border-blue-300 shadow-md";
            let badgeBg = "bg-blue-100 text-blue-800 border-blue-200";
            let nameColor = "text-blue-600";
            let quotaBg = "bg-blue-50 text-blue-800 border-blue-200";
            let btnBg = "bg-blue-600 hover:bg-blue-700 text-white shadow-md";
            let plusColor = "text-blue-600";

            if (isPro) {
              cardBorder = "border-emerald-500 shadow-xl lg:-translate-y-2 ring-2 ring-emerald-500/20";
              badgeBg = "bg-emerald-100 text-emerald-800 border-emerald-200";
              nameColor = "text-emerald-600";
              quotaBg = "bg-emerald-50 text-emerald-800 border-emerald-200";
              btnBg = "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md";
              plusColor = "text-emerald-600";
            } else if (isPremium) {
              cardBorder = "border-slate-200 hover:border-purple-300 shadow-md";
              badgeBg = "bg-purple-100 text-purple-800 border-purple-200";
              nameColor = "text-purple-600";
              quotaBg = "bg-purple-50 text-purple-800 border-purple-200";
              btnBg = "bg-purple-600 hover:bg-purple-700 text-white shadow-md";
              plusColor = "text-purple-600";
            }

            const annualMonthlyPriceFormatted = plan.annualMonthlyPrice.toFixed(2).replace('.', ',');

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl bg-white border transition-all duration-300 p-7 sm:p-8 ${cardBorder}`}
              >
                {/* Popular Tag above card */}
                {isPro && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[11px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-md flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-white" />
                    <span>MAIS VENDIDO</span>
                  </div>
                )}

                <div>
                  {/* Badge & Name Header */}
                  <div className="text-center space-y-1.5">
                    <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-black tracking-widest uppercase border ${badgeBg}`}>
                      {plan.badge}
                    </span>

                    <h3 className={`text-4xl font-black tracking-tight ${nameColor}`}>
                      {plan.name}
                    </h3>

                    <p className="text-xs text-slate-600 font-medium min-h-[32px] px-2 leading-snug">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="my-6 text-center space-y-1">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-3xl font-black text-slate-900">
                        R$ {billingCycle === "annual" ? plan.annualMonthlyPrice.toFixed(0) : plan.monthlyPrice}
                      </span>
                      <span className="text-sm font-semibold text-slate-500">/MÊS</span>
                    </div>

                    <p className="text-xs font-semibold text-slate-600">
                      ou 12x de <strong className="text-slate-900">R$ {annualMonthlyPriceFormatted}</strong> no Plano Anual
                    </p>

                    <div className="pt-2">
                      <span className="inline-block bg-blue-50 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full border border-blue-200 uppercase tracking-wide">
                        ECONOMIZE 20%
                      </span>
                    </div>
                  </div>

                  {/* Message Quota Tag */}
                  <div className="mb-6">
                    <div className={`p-2.5 rounded-xl border text-center font-extrabold text-xs tracking-wider uppercase ${quotaBg}`}>
                      {plan.messagesQuota}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-6">
                    <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Plus className={`w-4 h-4 shrink-0 mt-0.5 font-black ${plusColor}`} />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Multi Store Discounts Table for Premium */}
                    {plan.multiStoreDiscounts && (
                      <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
                        <p className="font-bold text-slate-700 text-[11px] uppercase tracking-wider">
                          DESCONTO MULTI LOJAS:
                        </p>
                        <div className="space-y-1.5">
                          {plan.multiStoreDiscounts.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center bg-white border border-slate-200 px-2.5 py-1 rounded text-[11px]">
                              <span className="text-slate-700 font-medium">{item.stores}</span>
                              <span className="text-purple-700 font-bold font-mono">{item.discount}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  {/* Storage Quota */}
                  {plan.storageQuota && (
                    <div className="py-3 border-t border-slate-200 text-center flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 mb-4">
                      <Cloud className="w-4 h-4 text-blue-600" />
                      <span>{plan.storageQuota}</span>
                    </div>
                  )}

                  {/* CTA Button */}
                  <button
                    onClick={() => onSelectPlanForStripe(plan.id, billingCycle)}
                    className={`w-full py-3.5 px-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${btnBg}`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Cancel note */}
                  <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-medium text-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>CANCELE QUANDO QUISER. (VÁLIDO APENAS PARA PLANOS MENSAIS)</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Support Banner */}
        <div className="mt-16 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mx-auto md:mx-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">Atendimento Especializado</h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Dúvidas sobre o melhor plano para sua oficina? Fale com nosso time técnico em tempo real.
              </p>
            </div>
          </div>
          <div className="text-right whitespace-nowrap">
            <a
              href="https://wa.me/5511926266419?text=Ol%C3%A1!%20Gostaria%20de%20esclarecer%20d%C3%BAvidas%20sobre%20os%20planos%20do%20Verari%20AutoSmart."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-5 py-3 rounded-xl hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              Atendimento via WhatsApp
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
