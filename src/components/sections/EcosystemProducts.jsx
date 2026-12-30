import React from 'react';
import { Store, ExternalLink } from 'lucide-react';

const EcosystemProducts = () => {
  return (
    <section id="ecossistema" className="py-10 bg-white border-t border-slate-100">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5B6576]">
            Ecossistema Node Flux
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-[#0F172A] mt-1 mb-1.5">
            Outros Produtos do Ecossistema Node Flux
          </h2>
          <p className="text-xs sm:text-sm text-[#5B6576]">
            Soluções complementares da Node Flux e parceiros oficiais para vendas online e infraestrutura.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <a
            href="https://nodefluxlojas.com/conheca/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl bg-[#F8FAFF] border border-[#DCE7FE] hover:border-[#0E43FB]/40 p-4 sm:p-5 transition-all"
          >
            <article className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#F5F8FF] border border-[#DCE7FE] text-[#0E43FB] flex items-center justify-center shrink-0">
                  <Store className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#5B6576] mb-0.5">
                    Catálogo &amp; Delivery
                  </span>
                  <h3 className="text-base font-display font-bold text-[#0F172A] group-hover:text-[#0E43FB] transition-colors">
                    Node Flux Lojas
                  </h3>
                  <p className="text-xs text-[#5B6576] leading-relaxed mt-0.5">
                    Cardápio e catálogo digital próprio com integração ao iFood, 0% de comissão nos pedidos diretos e 30 dias grátis.
                  </p>
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#0E43FB] whitespace-nowrap">
                <span className="hidden sm:inline">Conhecer</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </article>
          </a>

          <a
            href="https://economiadigital.shop/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl bg-[#F8FAFF] border border-[#DCE7FE] hover:border-[#0E43FB]/40 p-4 sm:p-5 transition-all"
          >
            <article className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src="/assets/economia-digital-logo.jpg"
                  alt="Economia Digital"
                  className="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#5B6576] mb-0.5">
                    Parceira Oficial
                  </span>
                  <h3 className="text-base font-display font-bold text-[#0F172A] group-hover:text-[#0E43FB] transition-colors">
                    Economia Digital
                  </h3>
                  <p className="text-xs text-[#5B6576] leading-relaxed mt-0.5">
                    Licenças originais Windows, Office 365, ferramentas de IA e produtividade com ativação imediata via PIX.
                  </p>
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#0E43FB] whitespace-nowrap">
                <span className="hidden sm:inline">Visitar loja</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </article>
          </a>
        </div>
      </div>
    </section>
  );
};

export default EcosystemProducts;
