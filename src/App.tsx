import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { PricingSection } from "./components/PricingSection";
import { FaqSection } from "./components/FaqSection";
import { DemoRequestSection } from "./components/DemoRequestSection";
import { StripeCheckoutModal } from "./components/StripeCheckoutModal";
import { PaymentConfirmation } from "./components/PaymentConfirmation";
import { LoginModal } from "./components/LoginModal";
import { Footer } from "./components/Footer";
import { PlanType, BillingCycle } from "./types";
import { MessageCircle } from "lucide-react";

export default function App() {
  const [activeView, setActiveView] = useState<"home" | "confirmation">("home");
  const [sessionId, setSessionId] = useState<string>("");

  // Stripe Checkout Modal
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("Pro");
  const [selectedCycle, setSelectedCycle] = useState<BillingCycle>("annual");

  // In-page Demo Request Modal / Drawer
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  // Login Modal
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Check URL query parameters on initial render
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sid = params.get("session_id");
    const path = window.location.pathname;

    if (sid || path.includes("/confirmacao")) {
      setSessionId(sid || "cs_demo_verification");
      setActiveView("confirmation");
    } else if (params.get("login") === "true") {
      setLoginModalOpen(true);
    }
  }, []);

  const handleNavigate = (view: "home" | "confirmation", targetSectionId?: string) => {
    setActiveView(view);
    if (view === "home" && targetSectionId) {
      setTimeout(() => {
        const elem = document.getElementById(targetSectionId);
        if (elem) {
          elem.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectPlanForStripe = (plan: PlanType, cycle: BillingCycle) => {
    setSelectedPlan(plan);
    setSelectedCycle(cycle);
    setCheckoutModalOpen(true);
  };

  const handlePaymentSuccess = (newSessionId: string) => {
    setCheckoutModalOpen(false);
    setSessionId(newSessionId);
    setActiveView("confirmation");
    window.history.pushState({}, "", `/confirmacao?session_id=${newSessionId}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      
      {/* Sticky Navbar */}
      <Navbar
        activeTab={activeView}
        onNavigate={handleNavigate}
        onOpenDemoModal={() => setDemoModalOpen(true)}
        onOpenLoginModal={() => setLoginModalOpen(true)}
      />

      {/* VIEW 1: PAYMENT CONFIRMATION PAGE */}
      {activeView === "confirmation" && (
        <PaymentConfirmation
          sessionId={sessionId}
          onNavigateHome={() => handleNavigate("home")}
          onOpenLoginModal={() => setLoginModalOpen(true)}
        />
      )}

      {/* VIEW 2: COMMERCIAL HOMEPAGE */}
      {activeView === "home" && (
        <main className="animate-fadeIn">
          {/* Hero Section */}
          <HeroSection
            onOpenDemoModal={() => setDemoModalOpen(true)}
            onNavigateToPlans={() => handleNavigate("home", "planos")}
          />

          {/* System Features Area */}
          <FeaturesSection onOpenDemoModal={() => setDemoModalOpen(true)} />

          {/* Plans & Pricing Area with Monthly/Annual Toggle & Stripe Checkout */}
          <PricingSection
            onSelectPlanForStripe={handleSelectPlanForStripe}
          />

          {/* Technical FAQ Section */}
          <FaqSection />

          {/* Demo Request Section with WhatsApp Redirection */}
          <DemoRequestSection />

          {/* Floating WhatsApp Quick Action Button */}
          <div className="fixed bottom-6 left-6 z-40">
            <a
              href={"https://wa.me/5511926266419?text=" + encodeURIComponent("Olá! Estou navegando no site da Verari AutoSmart (www.verari.com.br) e gostaria de suporte no WhatsApp.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-200 border border-emerald-400/50 cursor-pointer"
              title="Falar no WhatsApp"
            >
              <MessageCircle className="w-6 h-6 fill-white" />
            </a>
          </div>
        </main>
      )}

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenDemoModal={() => setDemoModalOpen(true)}
        onOpenLoginModal={() => setLoginModalOpen(true)}
      />

      {/* Login Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onOpenDemoModal={() => setDemoModalOpen(true)}
      />

      {/* Stripe Checkout Modal */}
      {checkoutModalOpen && (
        <StripeCheckoutModal
          planType={selectedPlan}
          billingCycle={selectedCycle}
          onClose={() => setCheckoutModalOpen(false)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {/* Popup Demo Request Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl p-3 sm:p-6 max-w-xl w-full max-h-[92vh] overflow-y-auto relative text-slate-900 shadow-2xl">
            <button
              onClick={() => setDemoModalOpen(false)}
              className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
              title="Fechar"
            >
              ✕
            </button>
            <DemoRequestSection isModal={true} onSubmitted={() => setDemoModalOpen(false)} />
          </div>
        </div>
      )}

    </div>
  );
}
