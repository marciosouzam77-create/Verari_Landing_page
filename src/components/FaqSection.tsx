import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, CheckCircle, Smartphone, Globe, Shield, Clock, Wrench } from "lucide-react";

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category?: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: "Funciona em qualquer navegador?",
    answer: "Sim! O Verari AutoSmart é 100% compatível com todos os navegadores modernos (Google Chrome, Safari, Microsoft Edge, Mozilla Firefox, entre outros)."
  },
  {
    id: 2,
    question: "Precisa de internet?",
    answer: "Sim, por ser um sistema 100% em nuvem, você precisa de conexão com a internet para acessar e gerenciar sua oficina em tempo real de qualquer lugar."
  },
  {
    id: 3,
    question: "Atualiza automaticamente?",
    answer: "Sim! Todas as melhorias, atualizações de recursos e rotinas de segurança acontecem automaticamente em nuvem, sem necessidade de baixar ou instalar nada."
  },
  {
    id: 4,
    question: "Tem aplicativo?",
    answer: "Não. É um site responsivo — uma página da web inteligente que se ajusta sozinha ao tamanho da tela de qualquer aparelho (celulares, tablets, notebooks e computadores de mesa)."
  },
  {
    id: 5,
    question: "Posso colocar o logo da minha oficina?",
    answer: "Sim, pode! O sistema permite personalizar as Ordens de Serviço, orçamentos e relatórios com a logotipo, endereço e contatos da sua oficina."
  },
  {
    id: 6,
    question: "Posso emitir Ordem de Serviço?",
    answer: "Sim! Você pode criar, imprimir e enviar Ordens de Serviço digitais completas diretamente para o WhatsApp do seu cliente."
  },
  {
    id: 7,
    question: "Posso anexar fotos e vídeos?",
    answer: "Sim! É possível anexar fotos e vídeos das peças, vistorias e serviços diretamente no checklist e na Ordem de Serviço digital."
  },
  {
    id: 8,
    question: "Consigo consultar o histórico do veículo?",
    answer: "Consegue! O histórico completo de manutenções, peças trocadas, quilometragem e serviços fica vinculado à placa do veículo."
  },
  {
    id: 9,
    question: "O sistema avisa a próxima troca de óleo?",
    answer: "Avisa de forma automática através do WhatsApp conforme criada a sua regra de retorno e revisão preventiva."
  },
  {
    id: 10,
    question: "O cliente recebe lembrete automaticamente?",
    answer: "Sim! O sistema automatiza o envio de lembretes de revisão, agendamentos e cobranças via WhatsApp."
  },
  {
    id: 11,
    question: "Posso acompanhar vários funcionários?",
    answer: "Sim! É possível cadastrar mecânicos, atendentes e gerentes, acompanhando a produtividade e comissões de cada membro da equipe."
  },
  {
    id: 12,
    question: "Existe controle de permissões?",
    answer: "Sim, existe conforme o seu perfil de acesso ao sistema. Você define o que cada colaborador pode visualizar ou alterar (ex: ocultar faturamento para mecânicos)."
  },
  {
    id: 13,
    question: "O sistema funciona 24 horas?",
    answer: "Sim, 24x7! A plataforma fica no ar 24 horas por dia, 7 dias por semana, com backup automático e infraestrutura segura em nuvem."
  }
];

export const FaqSection: React.FC = () => {
  // Keep first 2 open by default or toggleable
  const [openIds, setOpenIds] = useState<number[]>([1, 4, 9]);

  const toggleItem = (id: number) => {
    if (openIds.includes(id)) {
      setOpenIds(openIds.filter(i => i !== id));
    } else {
      setOpenIds([...openIds, id]);
    }
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 text-slate-900 border-t border-slate-200 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center space-y-4 mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
            <HelpCircle className="w-4 h-4 text-blue-600" />
            <span>Perguntas Frequentes</span>
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Perguntas Técnicas & Dúvidas Frequentes
          </h2>

          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Tire todas as suas dúvidas sobre o funcionamento, requisitos técnicos e automações do Verari AutoSmart para a sua oficina.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-white ${
                  isOpen 
                    ? "border-blue-300 shadow-md ring-1 ring-blue-100" 
                    : "border-slate-200 hover:border-slate-300 shadow-2xs"
                }`}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-slate-900 text-base sm:text-lg cursor-pointer focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <span>{item.question}</span>
                  </span>

                  <span className={`p-1.5 rounded-full transition-colors flex-shrink-0 ${isOpen ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-500"}`}>
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4 animate-in fade-in duration-200">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white text-center space-y-3 shadow-lg">
          <p className="font-extrabold text-lg sm:text-xl">Ainda tem alguma dúvida técnica?</p>
          <p className="text-sm text-blue-100 max-w-xl mx-auto">
            Nossa equipe de especialistas está pronta para responder suas perguntas e demonstrar o sistema em tempo real pelo WhatsApp.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/5511926266419?text=Ol%C3%A1!%20Tenho%20uma%20d%C3%BAvida%20t%C3%A9cnica%20sobre%20o%20Verari%20AutoSmart."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md cursor-pointer"
            >
              <span>Falar com Atendimento no WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
