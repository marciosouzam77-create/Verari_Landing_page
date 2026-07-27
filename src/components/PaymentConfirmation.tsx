import React, { useEffect, useState } from "react";
import { Subscription } from "../types";
import { CheckCircle2, ShieldCheck, Download, MessageSquare, ArrowRight, LogIn, Car, Calendar, CreditCard, Lock } from "lucide-react";

interface PaymentConfirmationProps {
  sessionId?: string;
  onNavigateHome: () => void;
  onOpenLoginModal?: () => void;
}

export const PaymentConfirmation: React.FC<PaymentConfirmationProps> = ({
  sessionId,
  onNavigateHome,
  onOpenLoginModal,
}) => {
  const [loading, setLoading] = useState(true);
  const [subData, setSubData] = useState<Subscription | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setLoading(false);
      return;
    }

    fetch(`/api/stripe/verify-session/${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.valid && data.subscription) {
          setSubData(data.subscription);
        }
      })
      .catch((err) => console.error("Error verifying Stripe session:", err))
      .finally(() => setLoading(false));
  }, [sessionId]);

  const directWhatsAppLink = "https://wa.me/5511926266419?text=" + encodeURIComponent(
    `Olá! Acabei de realizar a assinatura do Verari AutoSmart no site. ${subData ? `Minha empresa é ${subData.companyName} e meu plano é ${subData.plan}.` : ''}`
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

        {loading ? (
          <div className="text-center py-16 space-y-4">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-mono text-slate-500">Verificando confirmação do Stripe...</p>
          </div>
        ) : (
          <div className="space-y-8 animate-fadeIn relative z-10">
            
            {/* Header badge & icon */}
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 border-2 border-emerald-300 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                <Lock className="w-3.5 h-3.5" />
                <span>Pagamento Confirmado via Stripe</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Parabéns! Sua Assinatura está Ativa.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
                Seja bem-vindo ao <strong>Verari AutoSmart</strong>. O acesso da sua oficina foi liberado com sucesso.
              </p>
            </div>

            {/* Receipt & Subscription Details Card */}
            {subData && (
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4 font-sans shadow-2xs">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div>
                    <p className="text-[10px] font-mono uppercase text-slate-500 font-bold">ID da Sessão Stripe</p>
                    <p className="text-xs font-mono font-bold text-blue-700">{subData.stripeSessionId}</p>
                  </div>

                  <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-1 rounded-full">
                    Ativa
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-slate-500 font-mono font-bold">Assinante / Empresa:</p>
                    <p className="font-bold text-slate-900 text-sm">{subData.customerName}</p>
                    <p className="text-slate-600">{subData.companyName}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 font-mono font-bold">Plano Contratado:</p>
                    <p className="font-bold text-blue-700 text-sm">
                      Plano {subData.plan} ({subData.billingCycle === "annual" ? "Anual - 20% OFF" : "Mensal"})
                    </p>
                    <p className="text-emerald-700 font-mono font-bold">R$ {subData.amount.toFixed(2)}/mês</p>
                  </div>

                  <div>
                    <p className="text-slate-500 font-mono font-bold">Contato cadastrado:</p>
                    <p className="text-slate-700">{subData.email}</p>
                    <p className="text-slate-700">{subData.phone}</p>
                  </div>

                  <div>
                    <p className="text-slate-500 font-mono font-bold">Próxima Renovação:</p>
                    <p className="text-slate-700 font-mono font-bold">
                      {new Date(subData.renewalDate).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* Next Steps for workshop onboard */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-3 text-xs text-slate-700 shadow-2xs">
              <p className="font-bold text-slate-900 text-sm">🚀 Próximos Passos para Configurar sua Oficina:</p>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-700 leading-relaxed">
                <li>Acesse o painel do sistema para cadastrar os mecânicos e equipes.</li>
                <li>Configure os dados de emissão de NF-e e logo da oficina.</li>
                <li>Fale com nosso gerente de onboarding pelo WhatsApp para receber o treinamento inicial.</li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href={directWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Falar com Suporte no WhatsApp</span>
              </a>

              <button
                onClick={onOpenLoginModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Acessar o Sistema (Login)</span>
              </button>
            </div>

            <div className="text-center pt-4">
              <button
                onClick={onNavigateHome}
                className="text-xs text-slate-500 hover:text-slate-800 underline font-mono cursor-pointer"
              >
                Voltar para a Página Inicial (www.verari.com.br)
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
