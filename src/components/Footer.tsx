import React from "react";
import { MessageCircle, ShieldCheck, Lock, ExternalLink, PhoneCall, Mail } from "lucide-react";
import { VerariLogo } from "./VerariLogo";

interface FooterProps {
  onNavigate: (tab: "home" | "confirmation", targetSectionId?: string) => void;
  onOpenDemoModal: () => void;
  onOpenLoginModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDemoModal, onOpenLoginModal }) => {
  const directWhatsAppLink = "https://wa.me/5511926266419?text=" + encodeURIComponent("Olá! Estou no rodapé do site da Verari AutoSmart (www.verari.com.br) e gostaria de informações sobre o sistema para oficinas.");

  return (
    <footer className="bg-slate-100 border-t border-slate-200 text-slate-600 text-xs py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <VerariLogo
              size="md"
              variant="light"
              onClick={() => onNavigate("home")}
            />

            <p className="text-slate-600 text-xs leading-relaxed max-w-sm font-medium">
              Ideal para centros automotivos, troca de óleo, mecânicas, auto center e oficinas multimarcas.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={directWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-bold text-slate-900 text-sm">Navegação Rápida</p>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate("home", "funcionalidades")} className="hover:text-slate-900 transition-colors cursor-pointer">
                  Funcionalidades do Sistema
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("home", "planos")} className="hover:text-slate-900 transition-colors cursor-pointer">
                  Planos Start, Pro e Premium (20% OFF)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("home", "faq")} className="hover:text-slate-900 transition-colors cursor-pointer">
                  Perguntas Frequentes (FAQ)
                </button>
              </li>
              <li>
                <button onClick={onOpenDemoModal} className="hover:text-slate-900 transition-colors cursor-pointer">
                  Solicitar Demonstração
                </button>
              </li>
              <li>
                <button onClick={onOpenLoginModal} className="hover:text-blue-800 transition-colors text-blue-600 font-bold cursor-pointer">
                  Acessar Sistema (Login)
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Security */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-bold text-slate-900 text-sm">Segurança & Suporte</p>
            <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 text-slate-800 font-bold">
                <Lock className="w-4 h-4 text-emerald-600" />
                <span>Pagamento Processado pelo Stripe</span>
              </div>
              <p className="text-[11px] text-slate-600">
                Seus dados financeiros trafegam com criptografia de ponta a ponta. A Verari não armazena dados confidenciais do cartão.
              </p>
            </div>
            <p className="text-[11px] text-slate-500 font-mono">
              Atendimento oficial em todo o Brasil via WhatsApp.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Verari AutoSmart. Todos os direitos reservados. www.verari.com.br</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-700 cursor-pointer">Termos de Uso</span>
            <span>•</span>
            <span className="hover:text-slate-700 cursor-pointer">Privacidade</span>
            <span>•</span>
            <span className="text-emerald-700 font-bold">Atendimento via WhatsApp</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
