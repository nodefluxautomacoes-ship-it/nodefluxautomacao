import React, { useState } from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [selectedMobileIdx, setSelectedMobileIdx] = useState(1);

  const plans = [
    {
      name: 'Plano CRM Starter',
      tabName: 'CRM Starter',
      badge: null,
      price: isAnnual ? '99,90' : '147,00',
      period: '/ Por Mês',
      desc: 'Ideal para centralizar o WhatsApp e redes sociais da equipe com organização profissional.',
      features: [
        'Até 3 atendentes simultâneos',
        'WhatsApp, WhatsMeow & WebChat',
        'Integração com Telegram',
        'Funil Kanban, etiquetas e chatbot por setores',
        'Suporte técnico rápido via WhatsApp',
      ],
      ctaText: 'Assinar CRM Starter',
      href: 'https://wa.me/message/6XUWA2H7KYNAO1',
    },
    {
      name: 'Plano Business + IA 24/7',
      tabName: 'Business + IA',
      badge: 'Mais Vendido',
      price: isAnnual ? '199,90' : '297,00',
      period: '/ Por Mês',
      desc: 'Nossa solução completa com Agente de IA 24/7 no WhatsApp, API Oficial, Telegram e Agenda.',
      features: [
        'Agente de IA 24/7 no WhatsApp (OpenAI inclusa)',
        'WhatsApp Oficial, WhatsMeow, QR, Telegram & WebChat',
        'Qualificação de leads, Agenda & Disparos',
        'Funil Kanban completo + Relatórios gerenciais',
        'Até 10 atendentes + Setup VIP acompanhado',
      ],
      ctaText: 'Começar Com IA Agora',
      href: 'https://wa.me/message/6XUWA2H7KYNAO1',
    },
    {
      name: 'Plano Corporate & Custom',
      tabName: 'Corporate',
      badge: 'Alta Escala',
      price: 'Sob Medida',
      isCustomPrice: true,
      period: '/ Operação Dedicada',
      desc: 'Para empresas com alto volume de mensagens, múltiplos números e integrações sob medida.',
      features: [
        'Atendentes e conexões dimensionados sob demanda',
        'Integração com Instagram, Facebook & todas as 11 conexões',
        'Múltiplos Agentes de IA especializados por área',
        'Integração com ERPs, APIs REST, n8n e Webhooks',
        'Implantação assistida e treinamento da equipe',
        'Atendimento prioritário e acompanhamento dedicado',
      ],
      ctaText: 'Falar com Consultor Especialista',
      href: 'https://wa.me/message/6XUWA2H7KYNAO1',
    },
  ];

  const renderPlanCard = (plan, idx) => (
    <article
      key={idx}
      className={`bg-[#F5F8FF] rounded-[28px] overflow-hidden flex flex-col justify-between border transition-all duration-300 ${
        plan.badge === 'Mais Vendido'
          ? 'border-[#0E43FB] shadow-[0_20px_50px_rgba(14,67,251,0.14)]'
          : 'border-[#DCE7FE] hover:border-[#0E43FB]/40 hover:shadow-lg'
      }`}
    >
      {/* Card Upper Content */}
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="text-base font-display font-bold text-[#0E43FB]">
            {plan.name}
          </h3>
          {plan.badge && (
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold whitespace-nowrap ${
                plan.badge === 'Alta Escala'
                  ? 'bg-[#E8FAF1] text-[#007D44]'
                  : 'bg-[#E8F0FF] text-[#0E43FB]'
              }`}
            >
              {plan.badge}
            </span>
          )}
        </div>

        {/* Price Row */}
        <div className="flex flex-wrap items-baseline gap-1.5 mb-4">
          {plan.isCustomPrice ? (
            <span className="text-3xl xl:text-[34px] font-display font-extrabold text-[#0F172A]">
              Sob Medida
            </span>
          ) : (
            <span className="text-3xl xl:text-[36px] font-display font-extrabold text-[#0F172A]">
              R$ {plan.price}
            </span>
          )}
          <span className="text-xs text-[#5B6576] font-medium">
            {plan.period}
          </span>
        </div>

        <p className="text-sm text-[#5B6576] leading-relaxed pb-6 mb-6 border-b border-[#DCE7FE]">
          {plan.desc}
        </p>

        {/* Feature List with Brand Green Circular Checkmarks */}
        <ul className="space-y-3.5">
          {plan.features.map((feat, fIdx) => (
            <li key={fIdx} className="flex items-center gap-3">
              <span className="w-5 h-5 rounded-full bg-[#00A859] text-white flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
              <span className="text-sm text-[#475569] font-medium">
                {feat}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Full-Width Bottom Button */}
      <a
        href={plan.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full py-4 px-6 font-display font-bold text-sm sm:text-base text-center transition-colors block ${
          plan.badge === 'Mais Vendido'
            ? 'bg-[#0E43FB] hover:bg-[#0832C9] text-white'
            : 'bg-[#0F172A] hover:bg-[#0E43FB] text-white'
        }`}
      >
        {plan.ctaText}
      </a>
    </article>
  );

  return (
    <section id="planos" className="py-16 lg:py-24 bg-white">
      <div id="vitrine" className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="niotech-pill mb-4">
            <span>Planos de Automação &amp; CRM</span>
            <span>🔥</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-display font-extrabold text-[#0F172A] leading-[1.15] mb-4">
            Escolha o Plano Ideal Para Sua Operação
          </h2>
          <p className="text-sm sm:text-base text-[#5B6576] mb-8">
            Centralize seu atendimento em até 11 canais e coloque a Inteligência Artificial para atender, qualificar e agendar 24 horas por dia no WhatsApp.
          </p>

          {/* Pill Toggle: Monthly / Yearly */}
          <div className="inline-flex items-center p-1.5 rounded-full border border-[#D5E3FC] bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                !isAnnual
                  ? 'bg-[#0E43FB] text-white shadow-md shadow-[#0E43FB]/25'
                  : 'text-[#5B6576] hover:text-[#0F172A]'
              }`}
            >
              Mensal
            </button>
            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                isAnnual
                  ? 'bg-[#0E43FB] text-white shadow-md shadow-[#0E43FB]/25'
                  : 'text-[#5B6576] hover:text-[#0F172A]'
              }`}
            >
              Anual (-30%)
            </button>
          </div>
        </div>

        {/* Mobile Compact Plan Selector */}
        <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#F5F8FF] border border-[#DCE7FE] mb-6 lg:hidden">
          {plans.map((p, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => setSelectedMobileIdx(idx)}
              className={`py-2.5 px-2 rounded-xl text-[11px] font-extrabold transition-all text-center truncate ${
                selectedMobileIdx === idx
                  ? 'bg-[#0E43FB] text-white shadow-sm'
                  : 'text-[#0F172A]'
              }`}
            >
              {p.tabName}
            </button>
          ))}
        </div>

        {/* Mobile Single Card View */}
        <div className="lg:hidden">
          {renderPlanCard(plans[selectedMobileIdx], selectedMobileIdx)}
        </div>

        {/* Desktop 3-Column Grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {plans.map((plan, idx) => renderPlanCard(plan, idx))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
