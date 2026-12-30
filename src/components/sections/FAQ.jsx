import React, { useState } from 'react';
import { ChevronsRight } from 'lucide-react';

const faqs = [
  {
    q: 'Posso usar meu número atual de WhatsApp no CRM com IA?',
    a: 'Sim! Você pode conectar seu número atual via QR Code (WhatsApp / WhatsMeow) ou pela API Oficial da Meta, mantendo seu histórico e colocando vários atendentes + Inteligência Artificial 24/7 no mesmo número.',
  },
  {
    q: 'Como funciona o treinamento da IA e a transferência para humano?',
    a: 'Configuramos o Agente de IA com os serviços, dúvidas frequentes, regras de qualificação e horários da sua empresa. Quando o cliente solicita atenção especial ou está pronto para fechar, a IA transfere para sua equipe com o resumo completo da conversa.',
  },
  {
    q: 'Quantos atendentes e quais canais posso conectar no CRM?',
    a: 'Você pode distribuir atendimentos entre vários atendentes e setores no mesmo painel, integrando até 11 conexões: WhatsApp, WhatsMeow, WhatsApp Oficial, Facebook, Instagram, ConectHUB 360, HUB de Conexões, Telegram Bot (@BotFather), Telegram pessoal (MTProto), WebChat e HUB.',
  },
  {
    q: 'Como funcionam o Funil Kanban, agendamentos e lembretes automáticos?',
    a: 'Cada contato entra automaticamente no seu funil visual, onde sua equipe acompanha etapas de negociação, etiquetas e histórico. Já a IA agenda consultas, reuniões ou visitas 24h e dispara lembretes automáticos no WhatsApp para reduzir faltas.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: FAQ Accordion */}
          <div className="lg:col-span-6">
            <div className="niotech-pill mb-4">
              <span>FAQs</span>
              <span>🔥</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-display font-extrabold text-[#0F172A] leading-[1.15] mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-sm sm:text-base text-[#5B6576] mb-8 leading-relaxed">
              Tire suas dúvidas sobre nossa Automação de WhatsApp com IA 24/7, conexões disponíveis, Funil Kanban e implantação do CRM na sua equipe.
            </p>

            <div className="space-y-3.5">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#F5F8FF] border border-[#DCE7FE] overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                    >
                      <span className="text-sm sm:text-base font-display font-bold text-[#0F172A]">
                        {item.q}
                      </span>
                      <ChevronsRight
                        className={`w-5 h-5 text-[#0E43FB] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#5B6576] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Ice-Blue Dashboard Overview Visual */}
          <div className="lg:col-span-6">
            <div className="bg-[#E8F0FF] rounded-[32px] p-6 sm:p-8 relative overflow-hidden shadow-sm">
              {/* Top Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/logo-oficial.png"
                    alt="Node Flux Automação"
                    className="w-9 h-9 rounded-xl object-cover border border-white shadow-sm"
                  />
                  <span className="font-display font-extrabold text-[#0F172A] text-base">
                    Node Flux Automação
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white text-[#0E43FB] font-bold text-xs shadow-sm">
                  Visão Geral do CRM
                </span>
              </div>

              {/* 2 Summary Cards (Logo Blue->Green Gradient + Clean White) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-br from-[#0E43FB] to-[#008248] text-white rounded-2xl p-5 shadow-md">
                  <p className="text-[11px] opacity-90 mb-1">
                    Leads Qualificados pela IA
                  </p>
                  <p className="text-2xl font-display font-extrabold mb-4">
                    +1.840 / mês
                  </p>
                  <div className="flex items-center justify-between text-[11px] opacity-95 pt-2 border-t border-white/20">
                    <span>WHATSAPP IA 24/7</span>
                    <span className="font-bold">ATIVO</span>
                  </div>
                </div>

                <div className="bg-white text-[#0F172A] rounded-2xl p-5 shadow-sm">
                  <p className="text-[11px] text-[#5B6576] mb-1">
                    Tempo de Resposta no Funil
                  </p>
                  <p className="text-2xl font-display font-extrabold mb-4">
                    &lt; 5 segundos
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-[#0E43FB] font-bold pt-2 border-t border-slate-100">
                    <span>11 CONEXÕES CRM</span>
                    <span className="text-[#007D44]">24/7 ONLINE</span>
                  </div>
                </div>
              </div>

              {/* Weekly Activity Bars + Quick Links */}
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-display font-extrabold text-[#0F172A]">
                    Produtividade Semanal da Operação
                  </span>
                  <div className="flex items-center gap-3 text-[11px] font-bold">
                    <span className="flex items-center gap-1 text-[#0E43FB]">
                      <span className="w-2 h-2 rounded-full bg-[#0E43FB]" /> IA WhatsApp 24/7
                    </span>
                    <span className="flex items-center gap-1 text-[#007D44]">
                      <span className="w-2 h-2 rounded-full bg-[#00A859]" /> Conversões CRM
                    </span>
                  </div>
                </div>

                {/* Stylized Bar Chart (Logo Blue & Logo Green) */}
                <div className="grid grid-cols-7 gap-3 items-end h-28 pt-2 px-2">
                  {[65, 80, 55, 95, 85, 100, 90].map((h, i) => (
                    <div key={i} className="flex items-end justify-center gap-1 h-full">
                      <div
                        style={{ height: `${h}%` }}
                        className="w-2.5 rounded-full bg-[#0E43FB]"
                      />
                      <div
                        style={{ height: `${Math.max(40, h - 20)}%` }}
                        className="w-2.5 rounded-full bg-[#00A859]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
