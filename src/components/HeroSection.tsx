import React from "react";
import { CheckCircle2, ArrowRight, ShieldCheck, Zap, Star, MessageSquare, PlayCircle, Car, TrendingUp, Users } from "lucide-react";

interface HeroSectionProps {
  onOpenDemoModal: () => void;
  onNavigateToPlans: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemoModal, onNavigateToPlans }) => {
  const directWhatsAppLink = "https://wa.me/5511926266419?text=" + encodeURIComponent("Olá! Estou no site da Verari AutoSmart (www.verari.com.br) e gostaria de agendar uma demonstração do sistema para minha oficina.");

  return (
    <section className="relative overflow-hidden bg-slate-50 pt-12 pb-20 md:pt-20 md:pb-28 text-slate-900">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-blue-200/50 via-indigo-100/40 to-cyan-100/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
                <Zap className="w-3.5 h-3.5 text-blue-600 fill-blue-600/30" />
                <span>Verari AutoSmart</span>
              </span>
              <a
                href={directWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200 transition-all cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                <span>WhatsApp</span>
              </a>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono font-semibold text-slate-600 bg-white border border-slate-200 shadow-xs">
                www.verari.com.br
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              A Gestão <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600">Inteligente</span> que sua Oficina Merece.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Controle completo de <strong className="text-slate-900">Ordens de Serviço Digitais</strong>, orçamento via WhatsApp e gestão financeira. <span className="font-semibold text-slate-900">Ideal para centros automotivos, troca de óleo, mecânicas, auto center e oficinas multimarcas.</span>
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 max-w-xl mx-auto lg:mx-0 pt-2 font-medium">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>OS Digital com fotos e checklist</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Aprovação automática no WhatsApp</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Planos com 20% de Desconto Anual</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Controle de comissões de mecânicos</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenDemoModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-extrabold text-base px-7 py-4 rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Solicitar Demonstração Grátis</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onNavigateToPlans}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-base px-6 py-4 rounded-xl border border-slate-300 shadow-xs transition-all cursor-pointer"
              >
                <span>Ver Planos & Preços</span>
              </button>
            </div>

          </div>

          {/* Right Column: High-tech Visual System Dashboard Preview Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-white border border-slate-200 p-4 shadow-xl shadow-slate-200/80 overflow-hidden group">
              
              {/* Header bar of fake app window */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 text-xs text-slate-500 font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                  <span className="ml-2 font-semibold text-slate-700">verari-autosmart.app/os/preview</span>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded font-bold">ONLINE</span>
              </div>

              {/* OS Digital Card Simulation */}
              <div className="bg-slate-50 rounded-xl p-4 space-y-4 border border-slate-200">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold">
                      ORDEM DE SERVIÇO #OS-2026-884
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1 flex items-center gap-2">
                      <Car className="w-5 h-5 text-blue-600" />
                      <span>Honda Civic 2.0 EXL 2022</span>
                    </h3>
                    <p className="text-xs text-slate-500 font-mono">Placa: ABC-8E99 • Cliente: Roberto Silva</p>
                  </div>
                  <span className="bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full">
                    Aprovado via WhatsApp
                  </span>
                </div>

                {/* Checklist & Photos */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <p className="text-slate-500 text-[10px] font-mono">SERVIÇO EXECUTADO</p>
                    <p className="font-semibold text-slate-800 mt-0.5">Troca de Correia + Óleo Synt</p>
                    <p className="text-emerald-700 font-mono text-xs font-bold mt-1">R$ 680,00</p>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <p className="text-slate-500 text-[10px] font-mono">PEÇAS UTILIZADAS</p>
                    <p className="font-semibold text-slate-800 mt-0.5">Filtro + Kit Correia Dentada</p>
                    <p className="text-emerald-700 font-mono text-xs font-bold mt-1">R$ 540,00</p>
                  </div>
                </div>

                {/* Progress Tracker */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-700">Status do Box #02: Finalizando Lavagem</span>
                    <span className="text-blue-600 font-bold">90%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full w-[90%]" />
                  </div>
                </div>

                {/* Action Floating Badge */}
                <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Mensagem Automática</p>
                      <p className="text-[10px] text-slate-500">Aviso via WhatsApp enviado</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                    OS Concluída
                  </span>
                </div>
              </div>

            </div>

            {/* Decorative Floating Pill */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-white border border-slate-200 shadow-lg rounded-xl p-3 items-center gap-3 animate-bounce-slow">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">+20% Economia</p>
                <p className="text-[10px] text-slate-500 font-medium">Assinatura Anual Verari</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
