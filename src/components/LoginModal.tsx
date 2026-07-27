import React, { useState } from "react";
import { LogIn, Lock, Mail, Eye, EyeOff, ArrowRight, CheckCircle2 } from "lucide-react";
import { VerariLogo } from "./VerariLogo";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDemoModal?: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onOpenDemoModal }) => {
  const [emailOrCnpj, setEmailOrCnpj] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loggedInSuccess, setLoggedInSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrCnpj || !password) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setLoggedInSuccess(true);
    }, 1200);
  };

  const whatsappSupportLink = "https://wa.me/5511926266419?text=" + encodeURIComponent("Olá! Sou cliente Verari AutoSmart e preciso de ajuda para recuperar minha senha de acesso ao sistema.");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 max-w-md w-full relative text-slate-900 shadow-2xl overflow-y-auto max-h-[92vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
          title="Fechar"
        >
          ✕
        </button>

        {loggedInSuccess ? (
          <div className="py-8 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">Acesso Autorizado!</h3>
            <p className="text-sm text-slate-600">
              Redirecionando com segurança para o painel de gestão da sua oficina...
            </p>
            <div className="pt-4">
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-full animate-pulse"></div>
              </div>
            </div>
            <button
              onClick={() => {
                setLoggedInSuccess(false);
                onClose();
              }}
              className="mt-4 text-xs text-blue-600 hover:underline font-bold"
            >
              Voltar para o site
            </button>
          </div>
        ) : (
          <div>
            {/* Header / Logo */}
            <div className="text-center space-y-3 mb-6">
              <div className="flex justify-center">
                <VerariLogo size="md" variant="light" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Login no Sistema</h3>
                <p className="text-xs text-slate-500 font-medium">
                  Acesse o painel de gestão da sua oficina
                </p>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Field 1: Email or CNPJ */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  E-mail ou CNPJ da Oficina
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={emailOrCnpj}
                    onChange={(e) => setEmailOrCnpj(e.target.value)}
                    placeholder="oficina@exemplo.com.br ou 00.000.000/0001-00"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              {/* Field 2: Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700">Senha de Acesso</label>
                  <a
                    href={whatsappSupportLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 font-bold"
                  >
                    Esqueceu?
                  </a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Checkbox: Remember */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 font-medium">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Manter conectado</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Autenticando...
                  </span>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>Entrar no Sistema</span>
                  </>
                )}
              </button>
            </form>

            {/* Footer / Demo CTA */}
            <div className="mt-6 pt-5 border-t border-slate-100 text-center space-y-2">
              <p className="text-xs text-slate-500">
                Sua oficina ainda não usa o Verari AutoSmart?
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onOpenDemoModal) onOpenDemoModal();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
              >
                <span>Solicite uma demonstração grátis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
