import React, { useState } from "react";
import { MessageSquare, Send, CheckCircle, Car, PhoneCall, Sparkles, Building2, User, Mail, Box, HelpCircle } from "lucide-react";

interface DemoRequestSectionProps {
  onSubmitted?: () => void;
  isModal?: boolean;
}

export const DemoRequestSection: React.FC<DemoRequestSectionProps> = ({ onSubmitted, isModal = false }) => {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [boxCount, setBoxCount] = useState(2);
  const [challenge, setChallenge] = useState("Organização de Ordens de Serviço");
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg("Por favor, informe seu nome e telefone/WhatsApp.");
      return;
    }

    setErrorMsg("");
    setLoading(true);

    // Guaranteed fallback WhatsApp link
    const rawPhone = "5511926266419";
    const textMsg = `Olá! Gostaria de agendar uma demonstração da Verari AutoSmart (www.verari.com.br).\n\n*Nome:* ${fullName.trim()}\n*Empresa:* ${companyName.trim() || 'N/I'}\n*E-mail:* ${email.trim() || 'N/I'}\n*WhatsApp:* ${phone.trim()}\n*Equipe:* ${boxCount}\n*Desafio:* ${challenge}`;
    const fallbackWhatsappUrl = `https://wa.me/${rawPhone}?text=${encodeURIComponent(textMsg)}`;

    let finalUrl = fallbackWhatsappUrl;

    try {
      const response = await fetch("/api/demo-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          phone,
          email,
          boxCount,
          challenge,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.whatsappUrl) {
          finalUrl = data.whatsappUrl;
        }
      }
    } catch (err) {
      console.warn("Backend lead recording offline or error, proceeding with direct WhatsApp redirect.", err);
    } finally {
      setSubmitted(true);
      setWhatsappUrl(finalUrl);
      setLoading(false);

      // Attempt popup redirect to WhatsApp safely
      try {
        const openedWin = window.open(finalUrl, "_blank");
        if (!openedWin) {
          // Popup blocked - user can click the visible 'Abrir WhatsApp Agora' button
          console.log("Popup blocked or not allowed, user can click button directly.");
        }
      } catch (e) {
        console.log("Window open error:", e);
      }
    }
  };

  const content = (
    <div className={`${isModal ? "p-1 sm:p-2" : "bg-white rounded-3xl border border-slate-200 p-6 sm:p-12 shadow-xl"} relative text-slate-900`}>
      {/* Background Glow */}
      {!isModal && (
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      )}

      {submitted ? (
        <div className="text-center py-6 sm:py-8 space-y-5 animate-fadeIn">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto shadow-md">
            <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Solicitação Enviada!
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Obrigado, <strong>{fullName}</strong>! Seus dados foram salvos e nossa equipe está aguardando você no WhatsApp oficial da Verari:
          </p>

          <div className="bg-slate-100 p-3 rounded-xl border border-slate-200 inline-block text-emerald-800 font-mono font-bold text-sm sm:text-base shadow-xs">
            📲 WhatsApp Oficial
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Abrir WhatsApp Agora</span>
            </a>

            <button
              onClick={() => {
                setSubmitted(false);
                setFullName("");
                setPhone("");
                if (onSubmitted) onSubmitted();
              }}
              className="text-xs text-slate-500 underline hover:text-slate-800 px-3 py-2 cursor-pointer"
            >
              Concluir / Nova solicitação
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          
          {/* Left Column Text - shown only in full section, or hidden in compact modal */}
          {!isModal && (
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Atendimento Direto</span>
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                Agende uma Demonstração Sem Compromisso
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Veja ao vivo como o <strong>Verari AutoSmart</strong> organiza suas Ordens de Serviço, estoque e comunicação no WhatsApp.
              </p>

              <div className="space-y-2 pt-1 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Apresentação rápida com especialista</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Suporte direto via WhatsApp</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Sem necessidade de cartão de crédito</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                <Car className="w-7 h-7 text-blue-600 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-900">Verari AutoSmart</p>
                  <p className="text-[10px] text-slate-500 font-mono">www.verari.com.br</p>
                </div>
              </div>
            </div>
          )}

          {/* Form Container */}
          <div className={`${isModal ? "col-span-12" : "lg:col-span-7"} bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-200`}>
            
            {/* Modal Header inside form box */}
            {isModal && (
              <div className="mb-4 pr-6">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 mb-1.5">
                  <PhoneCall className="w-3 h-3" />
                  <span>Atendimento Direto</span>
                </span>
                <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 leading-tight">
                  Agendar uma Demonstração
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Preencha os dados para ser atendido no WhatsApp oficial da Verari.
                </p>
              </div>
            )}

            {errorMsg && (
              <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Seu Nome Completo *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex: Carlos Silva"
                      className="w-full bg-white border border-slate-300 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nome da Oficina / Empresa
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Ex: Auto Center Silva"
                      className="w-full bg-white border border-slate-300 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* WhatsApp Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    WhatsApp para Contato *
                  </label>
                  <div className="relative">
                    <PhoneCall className="w-4 h-4 text-emerald-600 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(11) 99999-9999"
                      className="w-full bg-white border border-slate-300 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    E-mail Comercial
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="carlos@oficina.com.br"
                      className="w-full bg-white border border-slate-300 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Size of Workshop */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tamanho da Equipe
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <select
                      value={boxCount}
                      onChange={(e) => setBoxCount(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none transition-colors"
                    >
                      <option value={1}>1 a 3 colaboradores</option>
                      <option value={4}>4 a 8 colaboradores</option>
                      <option value={8}>9 a 15 colaboradores</option>
                      <option value={15}>Mais de 15 colaboradores / Multi-lojas</option>
                    </select>
                  </div>
                </div>

                {/* Main Challenge */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Principal Desafio
                  </label>
                  <div className="relative">
                    <HelpCircle className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <select
                      value={challenge}
                      onChange={(e) => setChallenge(e.target.value)}
                      className="w-full bg-white border border-slate-300 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none transition-colors"
                    >
                      <option value="Organização de Ordens de Serviço">Organização de Ordens de Serviço</option>
                      <option value="Aprovação rápida via WhatsApp">Aprovação rápida via WhatsApp</option>
                      <option value="Gestão Financeira e Fluxo de Caixa">Gestão Financeira e Fluxo de Caixa</option>
                      <option value="Controle de Comissões de Mecânicos">Controle de Comissões de Mecânicos</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs sm:text-sm py-3.5 px-3 rounded-xl shadow-md transition-all cursor-pointer leading-tight text-center"
              >
                {loading ? (
                  <span>Processando solicitação...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 shrink-0" />
                    <span className="break-words">Solicitar Demonstração e Abrir WhatsApp</span>
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-slate-500 font-mono pt-0.5">
                Atendimento Verari no WhatsApp
              </p>

            </form>
          </div>

        </div>
      )}

    </div>
  );

  if (isModal) {
    return content;
  }

  return (
    <section id="demonstracao" className="py-20 bg-slate-100 text-slate-900 relative border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
};
