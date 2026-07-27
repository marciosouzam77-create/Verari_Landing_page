import React, { useState } from "react";
import { LogIn, Menu, X } from "lucide-react";
import { VerariLogo } from "./VerariLogo";

interface NavbarProps {
  activeTab: "home" | "confirmation";
  onNavigate: (tab: "home" | "confirmation", targetSectionId?: string) => void;
  onOpenDemoModal: () => void;
  onOpenLoginModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onNavigate, onOpenDemoModal, onOpenLoginModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    onNavigate("home", sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <VerariLogo
            size="md"
            variant="light"
            onClick={() => onNavigate("home")}
          />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleLinkClick("funcionalidades")}
              className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
            >
              Funcionalidades
            </button>
            <button
              onClick={() => handleLinkClick("planos")}
              className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
            >
              Planos & Preços
            </button>
            <button
              onClick={() => handleLinkClick("faq")}
              className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
            >
              Dúvidas Frequentes
            </button>
            <button
              onClick={() => handleLinkClick("demonstracao")}
              className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
            >
              Demonstração
            </button>
          </nav>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenLoginModal}
              className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-slate-900 transition-all cursor-pointer shadow-2xs"
            >
              <LogIn className="w-4 h-4 text-blue-600" />
              <span>Login / Entrar</span>
            </button>

            <button
              onClick={onOpenDemoModal}
              className="relative group bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white text-xs font-extrabold px-4 py-2.5 rounded-lg shadow-md shadow-blue-600/20 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Solicitar Demonstração
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenLoginModal}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-slate-800 bg-slate-100 rounded-lg border border-slate-200 cursor-pointer"
              title="Acessar Login"
            >
              <LogIn className="w-4 h-4 text-blue-600" />
              <span>Login</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 focus:outline-none"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-6 space-y-4 animate-fadeIn">
          <div className="flex flex-col gap-3">
            <button
              onClick={() => handleLinkClick("funcionalidades")}
              className="text-left px-3 py-2 text-base font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            >
              Funcionalidades
            </button>
            <button
              onClick={() => handleLinkClick("planos")}
              className="text-left px-3 py-2 text-base font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            >
              Planos & Preços
            </button>
            <button
              onClick={() => handleLinkClick("faq")}
              className="text-left px-3 py-2 text-base font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            >
              Perguntas Frequentes (FAQ)
            </button>
            <button
              onClick={() => handleLinkClick("demonstracao")}
              className="text-left px-3 py-2 text-base font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            >
              Solicitar Demonstração
            </button>

            <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenLoginModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-900 py-3 rounded-lg border border-slate-300 font-extrabold text-sm cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-blue-600" />
                <span>Acessar Sistema (Login)</span>
              </button>

              <button
                onClick={() => {
                  onOpenDemoModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold py-3 rounded-lg shadow-md text-sm text-center cursor-pointer"
              >
                Agendar Demonstração Grátis
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
