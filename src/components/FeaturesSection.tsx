import React, { useState } from "react";
import { SYSTEM_FEATURES } from "../data/mockData";
import { Wrench, DollarSign, Package, MessageSquare, FileText, BarChart3, CheckCircle, ArrowRight, ShieldCheck, Zap } from "lucide-react";

interface FeaturesSectionProps {
  onOpenDemoModal: () => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onOpenDemoModal }) => {
  const [activeFeatureId, setActiveFeatureId] = useState(SYSTEM_FEATURES[0].id);

  const activeFeature = SYSTEM_FEATURES.find(f => f.id === activeFeatureId) || SYSTEM_FEATURES[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Wrench": return <Wrench className="w-6 h-6 text-blue-600" />;
      case "DollarSign": return <DollarSign className="w-6 h-6 text-emerald-600" />;
      case "Package": return <Package className="w-6 h-6 text-amber-600" />;
      case "MessageSquare": return <MessageSquare className="w-6 h-6 text-blue-600" />;
      case "FileText": return <FileText className="w-6 h-6 text-indigo-600" />;
      case "BarChart3": return <BarChart3 className="w-6 h-6 text-purple-600" />;
      default: return <Zap className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="funcionalidades" className="py-20 bg-white text-slate-900 border-t border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Zap className="w-3.5 h-3.5" />
            <span>Recursos da Plataforma Verari AutoSmart</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Tudo o que sua Oficina precisa para funcionar com Máxima Eficiência
          </h2>
          <p className="text-base text-slate-600">
            Desenvolvido exclusivamente para a realidade das oficinas e centros automotivos brasileiros. Simplifique a rotina e multiplique seus lucros.
          </p>
        </div>

        {/* Feature Navigation Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-8 sm:mb-12">
          {SYSTEM_FEATURES.map((item) => {
            const isActive = item.id === activeFeatureId;
            return (
              <button
                key={item.id}
                onClick={() => setActiveFeatureId(item.id)}
                className={`flex items-center justify-center text-center gap-2 px-3.5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all border cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-blue-600 shadow-md"
                    : "bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-200"
                }`}
              >
                {getIcon(item.icon)}
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Feature Spotlight Box */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 sm:p-6 md:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Feature Information */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="inline-block bg-blue-100 border border-blue-200 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
                {activeFeature.badge}
              </div>
              
              <h3 className="text-xl sm:text-3xl font-bold text-slate-900">
                {activeFeature.title}
              </h3>

              <p className="text-sm sm:text-base text-blue-700 font-semibold">
                {activeFeature.subtitle}
              </p>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {activeFeature.description}
              </p>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-mono text-slate-500 uppercase tracking-wider font-bold">
                  Destaques deste módulo:
                </p>
                <ul className="space-y-2">
                  {activeFeature.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs sm:text-sm text-slate-800 font-medium">
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 sm:pt-4">
                <button
                  onClick={onOpenDemoModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-extrabold text-sm px-6 py-3 rounded-xl shadow-md shadow-blue-600/20 transition-all cursor-pointer"
                >
                  <span>Testar Módulo na Demonstração</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive Module Mockup Graphic */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-xl p-3.5 sm:p-5 border border-slate-200 space-y-3 sm:space-y-4 font-sans shadow-xs">
                
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                      {getIcon(activeFeature.icon)}
                    </div>
                    <div>
                      <p className="text-xs font-mono text-slate-500">MÓDULO ATIVO</p>
                      <p className="text-sm font-bold text-slate-900">{activeFeature.title}</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded border border-emerald-200 font-bold">
                    Sincronizado
                  </span>
                </div>

                {/* Simulated Content Based on Feature */}
                {activeFeature.id === "os" && (
                  <div className="space-y-3 text-xs">
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-center">
                      <div>
                        <p className="font-bold text-slate-900">OS #1092 - Troca Amortecedores Dianteiros</p>
                        <p className="text-slate-500 text-[11px]">Veículo: Corolla 2.0 • Mecânico: João Pedro</p>
                      </div>
                      <span className="text-blue-700 font-bold bg-blue-50 px-2 py-1 rounded border border-blue-200">R$ 1.450,00</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
                      <div className="bg-slate-50 p-2 rounded border border-slate-200">
                        <span className="text-emerald-700 font-bold">✓ Checklist:</span> 4 fotos anexadas
                      </div>
                      <div className="bg-slate-50 p-2 rounded border border-slate-200">
                        <span className="text-blue-700 font-bold">✓ WhatsApp:</span> Aprovado pelo cliente
                      </div>
                    </div>
                  </div>
                )}

                {activeFeature.id === "financeiro" && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                        <p className="text-slate-500 text-[10px] font-bold">FATURAMENTO HOJE</p>
                        <p className="text-lg font-bold text-emerald-700 font-mono">R$ 4.820,00</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                        <p className="text-slate-500 text-[10px] font-bold">LUCRO BRUTO ESTIMADO</p>
                        <p className="text-lg font-bold text-blue-700 font-mono">R$ 2.140,00</p>
                      </div>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded border border-slate-200 text-[11px] text-slate-700 font-medium">
                      📊 DRE Automotivo calculado com comissões deduzidas.
                    </div>
                  </div>
                )}

                {activeFeature.id === "whatsapp" && (
                  <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs space-y-2">
                    <div className="flex items-center gap-2 text-emerald-800 font-bold">
                      <MessageSquare className="w-4 h-4" />
                      <span>Mensagem Automática via WhatsApp:</span>
                    </div>
                    <p className="text-slate-800 bg-white p-2.5 rounded border border-emerald-200 text-[11px] font-mono leading-relaxed">
                      "Olá Marcos! Seu Honda Civic está pronto na oficina. A OS #1092 foi finalizada com sucesso."
                    </p>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>

        {/* Feature Grid Summary */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SYSTEM_FEATURES.map((feat) => (
            <div
              key={feat.id}
              onClick={() => setActiveFeatureId(feat.id)}
              className={`p-6 rounded-xl border transition-all cursor-pointer ${
                feat.id === activeFeatureId
                  ? "bg-blue-50/80 border-blue-400 shadow-md"
                  : "bg-slate-50 border-slate-200 hover:border-slate-300 hover:bg-slate-100/80"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
                  {getIcon(feat.icon)}
                </div>
                <h4 className="font-bold text-slate-900 text-base">{feat.title}</h4>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2">
                {feat.subtitle}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
