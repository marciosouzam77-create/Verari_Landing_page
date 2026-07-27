import React, { useState } from "react";
import { PlanType, BillingCycle } from "../types";
import { PLANS_DATA } from "../data/mockData";
import { X, Lock, CreditCard, CheckCircle2, ShieldCheck, ArrowRight, Building2, User, Mail, Phone, QrCode } from "lucide-react";
import { VerariLogo } from "./VerariLogo";

interface StripeCheckoutModalProps {
  planType: PlanType;
  billingCycle: BillingCycle;
  onClose: () => void;
  onPaymentSuccess: (sessionId: string) => void;
}

export const StripeCheckoutModal: React.FC<StripeCheckoutModalProps> = ({
  planType,
  billingCycle,
  onClose,
  onPaymentSuccess,
}) => {
  const plan = PLANS_DATA.find((p) => p.id === planType) || PLANS_DATA[1];
  const monthlyRate = billingCycle === "annual" ? plan.annualMonthlyPrice : plan.monthlyPrice;
  const totalAmount = billingCycle === "annual" ? monthlyRate * 12 : monthlyRate;

  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "pix">("card");

  // Card fields mock
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvc, setCardCvc] = useState("123");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !email || !phone) {
      setErrorMsg("Preencha seu nome, e-mail e telefone de contato.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/stripe/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: planType,
          billingCycle,
          customerName,
          companyName: companyName || "Oficina AutoSmart",
          email,
          phone,
        }),
      });

      const data = await res.json();

      if (data.success && data.sessionId) {
        onPaymentSuccess(data.sessionId);
      } else {
        setErrorMsg(data.error || "Erro ao processar checkout via Stripe.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Erro de conexão ao processar o Stripe.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden max-h-[92vh] flex flex-col shadow-2xl relative text-white">
        
        {/* Modal Header */}
        <div className="bg-slate-950 p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <VerariLogo size="sm" showSubtitle={false} />
            <div className="h-6 w-[1px] bg-slate-800" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white text-base">Checkout Seguro</span>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                  SSL 256-bit
                </span>
              </div>
              <p className="text-xs text-slate-400">Verari AutoSmart (www.verari.com.br)</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[85vh] overflow-y-auto">
          
          {/* Plan Summary Card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded">
                  Plano {plan.name}
                </span>
                <span className="text-xs font-semibold text-slate-300">
                  ({billingCycle === "annual" ? "Ciclo Anual - 20% OFF" : "Ciclo Mensal"})
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{plan.boxLimit}</p>
            </div>

            <div className="text-right sm:text-right">
              <p className="text-xs text-slate-400">Valor total cobrado:</p>
              <p className="text-2xl font-extrabold text-emerald-400 font-mono">
                R$ {totalAmount.toFixed(2)}
              </p>
              {billingCycle === "annual" && (
                <p className="text-[10px] text-cyan-300 font-mono">
                  (Equivalente a R$ {monthlyRate}/mês)
                </p>
              )}
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-lg">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleProcessPayment} className="space-y-4">
            
            {/* Customer Details */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                1. Dados do Assinante
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Nome Completo *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex: Roberto Silva"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">Nome da Oficina / Empresa</label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Ex: Silva Auto Center"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">E-mail para Recibo *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="roberto@autocenter.com.br"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1">WhatsApp / Celular *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(11) 98888-7777"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                2. Método de Pagamento (Stripe Sandbox)
              </h4>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === "card"
                      ? "bg-blue-600/20 border-cyan-400 text-cyan-300"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Cartão de Crédito</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("pix")}
                  className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === "pix"
                      ? "bg-emerald-600/20 border-emerald-400 text-emerald-300"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>PIX via Stripe</span>
                </button>
              </div>

              {paymentMethod === "card" ? (
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Número do Cartão</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Validade</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">CVC / CVC2</label>
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-emerald-950/30 rounded-xl border border-emerald-800/50 text-center space-y-2">
                  <QrCode className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="text-xs font-bold text-emerald-300">Aprovação Instantânea via PIX Stripe</p>
                  <p className="text-[11px] text-slate-300">
                    Ao confirmar, o QR Code e o código Copia e Cola serão gerados.
                  </p>
                </div>
              )}
            </div>

            {/* Submit Action */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-sm py-4 rounded-xl shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span>Processando com Stripe...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Confirmar Assinatura (R$ {totalAmount.toFixed(2)})</span>
                  </>
                )}
              </button>
            </div>

          </form>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 text-center text-[11px] text-slate-400 font-mono">
          Suporte e Atendimento via <strong>WhatsApp</strong>
        </div>

      </div>
    </div>
  );
};
