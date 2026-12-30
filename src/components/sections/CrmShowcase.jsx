import React, { useState, useRef } from 'react';
import {
  Check,
  ArrowRight,
  Bot,
  MessageSquare,
  TrendingUp,
  Play,
  LayoutDashboard,
  MessageCircle,
  Zap,
  ShieldCheck,
  Facebook,
  Instagram,
  Grid,
  Share2,
  Send,
  UserCheck,
  Network,
  Clock,
  CheckCircle2,
  CalendarCheck,
  XCircle,
} from 'lucide-react';

const allCrmChannels = [
  { name: 'WhatsApp', icon: MessageCircle, color: 'text-[#25D366]' },
  { name: 'WhatsMeow', icon: Zap, color: 'text-[#00A859]' },
  { name: 'WhatsApp Oficial', icon: ShieldCheck, color: 'text-[#128C7E]' },
  { name: 'Facebook', icon: Facebook, color: 'text-[#1877F2]' },
  { name: 'Instagram', icon: Instagram, color: 'text-[#E4405F]' },
  { name: 'ConectHUB 360', icon: Grid, color: 'text-[#0E43FB]' },
  { name: 'HUB de Conexões', icon: Share2, color: 'text-[#3B82F6]' },
  { name: 'Telegram Bot (@BotFather)', icon: Send, color: 'text-[#229ED9]' },
  { name: 'Telegram pessoal (MTProto)', icon: UserCheck, color: 'text-[#0088CC]' },
  { name: 'WebChat', icon: MessageSquare, color: 'text-[#0E43FB]' },
  { name: 'HUB', icon: Network, color: 'text-[#00A859]' },
];

const pipelineSteps = [
  {
    num: '01',
    title: 'Captação Multicanal',
    desc: 'Leads de WhatsApp, Instagram, Facebook, Telegram e WebChat caem em uma única caixa de entrada.',
  },
  {
    num: '02',
    title: 'Triagem & Qualificação IA em 3s',
    desc: 'A IA entende texto e áudio, responde dúvidas, coleta dados essenciais e identifica prioridade.',
  },
  {
    num: '03',
    title: 'Gestão no Funil Kanban & Agenda',
    desc: 'Cada oportunidade avança automaticamente de etapa com lembretes e agendamento confirmado.',
  },
  {
    num: '04',
    title: 'Fechamento & Pós-Venda',
    desc: 'Sua equipe recebe o resumo pronto para fechar mais rápido e ativa follow-up automático.',
  },
];

const CrmShowcase = () => {
  const [activeTab, setActiveTab] = useState('ia');
  const tabRefs = useRef([]);

  const tabs = [
    {
      id: 'ia',
      label: 'Agente de IA 24/7 no WhatsApp',
      icon: Bot,
    },
    {
      id: 'multicanal',
      label: 'CRM Multicanal & 11 Conexões',
      icon: MessageSquare,
    },
    {
      id: 'produtividade',
      label: 'Fluxos, Funil & Economia de Tempo',
      icon: TrendingUp,
    },
  ];

  const handleSelectTab = (id, idx) => {
    setActiveTab(id);
    const el = tabRefs.current[idx];
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  };

  return (
    <section id="crm" className="py-6 px-3 sm:px-6">
      <div id="sistemas" className="bg-[#F5F8FF] border border-[#DCE7FE] rounded-[32px] sm:rounded-[44px] py-14 lg:py-20 px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto">
        <div className="max-w-7xl mx-auto">
          {/* Interactive Tablist - Single-row scrollable */}
          <div
            role="tablist"
            aria-label="Recursos de Automação e CRM"
            className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-2 mb-10 flex-nowrap"
          >
            {tabs.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`crm-tab-${tab.id}`}
                  aria-selected={isActive}
                  onClick={() => handleSelectTab(tab.id, idx)}
                  className={`relative flex-none inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0E43FB] text-white shadow-lg shadow-[#0E43FB]/25 after:content-[""] after:absolute after:left-5 after:right-5 after:bottom-0 after:border-b-[3px] after:border-white/90'
                      : 'bg-white text-[#0F172A] hover:text-[#0E43FB] border border-[#D5E3FC]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: AGENTE DE IA 24/7 NO WHATSAPP */}
          <div
            role="tabpanel"
            aria-labelledby="crm-tab-ia"
            tabIndex={activeTab === 'ia' ? 0 : undefined}
            hidden={activeTab !== 'ia'}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <div className="niotech-pill mb-4">
                  <span>Atendimento Inteligente 24/7</span>
                  <span>🔥</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-display font-extrabold text-[#0F172A] leading-[1.15] mb-4">
                  Seu WhatsApp Respondendo, Qualificando e Agendando Sozinho 24h!
                </h2>

                <p className="text-[#5B6576] text-sm sm:text-base leading-relaxed mb-6">
                  Chega de perder vendas porque a equipe demorou para responder ou estava fora do expediente. O{' '}
                  <strong className="text-[#0F172A]">Agente de IA Node Flux</strong> conversa com naturalidade em texto e áudio, qualifica cada lead, agenda horários automaticamente e entrega o resumo completo para o vendedor assumir na hora certa.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                  {[
                    'Compreende Áudio e Texto Naturalmente',
                    'Qualificação Automática de Leads',
                    'Agendamento 24h com Lembretes',
                    'Resumo Inteligente para Equipe Humana',
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#00A859] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span className="text-sm font-bold text-[#0F172A]">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://wa.me/message/6XUWA2H7KYNAO1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0E43FB] hover:bg-[#0832C9] text-white font-bold text-sm sm:text-base px-8 py-4 rounded-full shadow-lg shadow-[#0E43FB]/25 transition-all"
                  >
                    <span>Testar IA no WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="https://youtu.be/gWiEFEQy8I0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#0F172A] font-bold text-sm px-6 py-4 rounded-full border border-[#0F172A]/20 transition-all"
                  >
                    <Play className="w-4 h-4 text-[#0E43FB] fill-current" />
                    <span>Ver Vídeo Demonstrativo</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-white rounded-[32px] p-5 sm:p-6 border border-[#DCE7FE] shadow-[0_20px_60px_rgba(14,67,251,0.08)]">
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#E8F0FF] text-[#0E43FB] flex items-center justify-center">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-extrabold text-[#0F172A]">
                          Simulação Real • WhatsApp IA
                        </p>
                        <p className="text-[11px] font-bold text-[#007D44]">
                          Online 24/7 • Tempo médio: 3 segundos
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#E8FAF1] text-[#007D44] font-extrabold text-[11px]">
                      22:48
                    </span>
                  </div>

                  <div className="space-y-3 text-xs sm:text-[13px] mb-5">
                    <div className="bg-[#F5F8FF] border border-[#DCE7FE] text-[#0F172A] rounded-2xl rounded-tl-none p-3.5 max-w-[88%]">
                      Olá! Vi o anúncio de vocês. Vocês têm disponibilidade para orçamento e demonstração amanhã?
                      <span className="block text-[10px] text-[#5B6576] mt-1">22:48 • Novo Lead</span>
                    </div>

                    <div className="bg-[#0E43FB] text-white rounded-2xl rounded-tr-none p-3.5 ml-auto max-w-[90%] shadow-sm">
                      Olá! Que ótimo receber seu contato 😊 Para já adiantar sua apresentação: sua equipe hoje tem quantos atendentes no WhatsApp?
                      <span className="block text-[10px] text-white/80 mt-1">22:48 • Agente IA Node Flux (3s)</span>
                    </div>

                    <div className="bg-[#F5F8FF] border border-[#DCE7FE] text-[#0F172A] rounded-2xl rounded-tl-none p-3.5 max-w-[85%]">
                      Somos 5 pessoas no comercial e perdemos muitas mensagens fora do horário.
                      <span className="block text-[10px] text-[#5B6576] mt-1">22:49 • Cliente</span>
                    </div>

                    <div className="bg-[#E8FAF1] border border-[#A7EBC8] text-[#0F172A] rounded-2xl p-3.5 max-w-[94%] flex items-start gap-2.5">
                      <CalendarCheck className="w-4 h-4 text-[#007D44] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">
                          Perfeito! Tenho horário amanhã às 10:00 ou às 15:00 com nosso especialista.
                        </p>
                        <p className="text-[11px] text-[#007D44] font-semibold mt-1">
                          Lead qualificado e lembrete automático ativado no CRM ✓
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* CRM Kanban Move Indicator */}
                  <div className="p-3.5 rounded-2xl bg-[#F5F8FF] border border-[#DCE7FE]">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E43FB] mb-2">
                      Movimentação Automática no Funil Kanban:
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="px-2.5 py-1 rounded-full bg-white border border-[#DCE7FE] text-[#5B6576]">
                        Novo Contato
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0E43FB]" />
                      <span className="px-2.5 py-1 rounded-full bg-[#E8F0FF] text-[#0E43FB]">
                        Qualificado pela IA
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00A859]" />
                      <span className="px-2.5 py-1 rounded-full bg-[#00A859] text-white inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Reunião Agendada
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TAB 2: CRM MULTICANAL & 11 CONEXÕES */}
          <div
            role="tabpanel"
            aria-labelledby="crm-tab-multicanal"
            tabIndex={activeTab === 'multicanal' ? 0 : undefined}
            hidden={activeTab !== 'multicanal'}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <div className="niotech-pill mb-4">
                  <span>CRM Completo &amp; Múltiplas Conexões</span>
                  <span>🔥</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-display font-extrabold text-[#0F172A] leading-[1.15] mb-4">
                  Conecte Todos os Seus Canais de Atendimento em um Só CRM!
                </h2>

                <p className="text-[#5B6576] text-sm sm:text-base leading-relaxed mb-6">
                  Chega de perder mensagens em vários celulares ou abas diferentes. Nosso{' '}
                  <strong className="text-[#0F172A]">CRM Node Flux</strong> centraliza todas as suas conexões com vários atendentes simultâneos, setores, etiquetas e Funil Kanban em uma única tela.
                </p>

                {/* All 11 Connections Box */}
                <div className="bg-white rounded-3xl p-5 border border-[#DCE7FE] shadow-sm mb-7">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#0E43FB] mb-3">
                    Todas as 11 conexões disponíveis no nosso CRM:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {allCrmChannels.map((ch, idx) => {
                      const Icon = ch.icon;
                      return (
                        <div
                          key={idx}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F5F8FF] border border-[#DCE7FE]"
                        >
                          <Icon className={`w-4 h-4 ${ch.color} shrink-0`} />
                          <span className="text-xs font-bold text-[#0F172A] truncate">
                            {ch.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://wa.me/message/6XUWA2H7KYNAO1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0E43FB] hover:bg-[#0832C9] text-white font-bold text-sm sm:text-base px-8 py-4 rounded-full shadow-lg shadow-[#0E43FB]/25 transition-all"
                  >
                    <span>Agendar Demonstração</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="https://app.nodeflux.app/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#0F172A] font-bold text-sm px-6 py-4 rounded-full border border-[#0F172A]/20 transition-all"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#0E43FB]" />
                    <span>Acessar CRM</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-white rounded-[32px] p-5 sm:p-6 border border-[#DCE7FE] shadow-[0_20px_60px_rgba(14,67,251,0.08)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
                    <span className="text-xs font-extrabold text-[#0F172A]">
                      Painel Multicanal • Node Flux CRM
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#E8FAF1] text-[#007D44] font-extrabold text-xs">
                      11 Canais Integrados
                    </span>
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-slate-100 bg-[#F5F8FF] mb-4">
                    <img
                      src="/assets/crm-nodeflux.png"
                      alt="Painel CRM Multiatendimento Node Flux"
                      className="w-full h-[290px] sm:h-[330px] object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#0F172A] px-2">
                    <span>✓ WhatsApp, WhatsMeow &amp; Oficial</span>
                    <span>✓ Instagram, Facebook &amp; Telegram</span>
                    <span className="text-[#007D44]">✓ ConectHUB 360 &amp; WebChat</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TAB 3: FLUXOS, FUNIL & ECONOMIA DE TEMPO */}
          <div
            role="tabpanel"
            aria-labelledby="crm-tab-produtividade"
            tabIndex={activeTab === 'produtividade' ? 0 : undefined}
            hidden={activeTab !== 'produtividade'}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <div className="niotech-pill mb-4">
                  <span>Mais Vendas &amp; Menos Retrabalho</span>
                  <span>🔥</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-display font-extrabold text-[#0F172A] leading-[1.15] mb-4">
                  Elimine Gargalos com Fluxos Automáticos e Funil Organizado!
                </h2>

                <p className="text-[#5B6576] text-sm sm:text-base leading-relaxed mb-6">
                  Sua equipe para de perder horas com perguntas repetitivas e passa a focar apenas em fechar negócios. Combine{' '}
                  <strong className="text-[#0F172A]">follow-up automático</strong>, distribuição inteligente de leads, relatórios de conversão e integrações via API/Webhooks.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                  {[
                    'Follow-up Automático de Orçamentos',
                    'Distribuição Inteligente por Setor',
                    'Relatórios de Tempo e Conversão',
                    'API Aberta, Webhooks & n8n',
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#00A859] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span className="text-sm font-bold text-[#0F172A]">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/message/6XUWA2H7KYNAO1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0E43FB] hover:bg-[#0832C9] text-white font-bold text-sm sm:text-base px-8 py-4 rounded-full shadow-lg shadow-[#0E43FB]/25 transition-all"
                >
                  <span>Falar com Especialista</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-white rounded-[32px] p-5 sm:p-6 border border-[#DCE7FE] shadow-[0_20px_60px_rgba(14,67,251,0.08)]">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                    <span className="text-xs sm:text-sm font-extrabold text-[#0F172A]">
                      Pipeline Automático de Conversão &amp; ROI
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#E8F0FF] text-[#0E43FB] font-extrabold text-[11px]">
                      Fluxo Contínuo
                    </span>
                  </div>

                  <div className="space-y-2.5 mb-5">
                    {pipelineSteps.map((st) => (
                      <div
                        key={st.num}
                        className="flex items-start gap-3 p-3 rounded-2xl bg-[#F5F8FF] border border-[#DCE7FE]"
                      >
                        <span className="w-8 h-8 rounded-xl bg-[#0E43FB] text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                          {st.num}
                        </span>
                        <div>
                          <p className="text-xs sm:text-sm font-extrabold text-[#0F172A]">
                            {st.title}
                          </p>
                          <p className="text-[11px] sm:text-xs text-[#5B6576] leading-relaxed">
                            {st.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Before vs After Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#5B6576] mb-1">
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        <span>Sem Automação</span>
                      </div>
                      <p className="text-[11px] text-[#5B6576] leading-relaxed">
                        Horas de espera, conversas espalhadas em vários celulares e leads perdidos fora do horário.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#E8FAF1] border border-[#A7EBC8]">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#007D44] mb-1">
                        <Clock className="w-4 h-4 text-[#00A859] shrink-0" />
                        <span>Com Node Flux</span>
                      </div>
                      <p className="text-[11px] text-[#0F172A] leading-relaxed font-medium">
                        Atendimento 24/7 em segundos, histórico centralizado e funil organizado pronto para escalar.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrmShowcase;
