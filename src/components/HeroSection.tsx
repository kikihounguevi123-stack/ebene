import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, HeartHandshake, Truck } from 'lucide-react';

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onOpenBespokeModal: () => void;
  onOpenAiAdvice: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCatalog,
  onOpenBespokeModal,
  onOpenAiAdvice,
}) => {
  return (
    <section className="relative bg-[#f5ece7] border-b border-[#e8d7cf] overflow-hidden">
      
      {/* Decorative Background Blob */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#9a4025]/10 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#cca830]/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ffdbd1]/80 border border-[#f0beb1] text-[#78230f] text-xs font-semibold tracking-wide">
              <Sparkles size={14} className="text-[#9a4025]" />
              <span>Cosmétiques Biologiques & Confection Sur-Mesure</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#3b0900] leading-[1.15] tracking-tight">
              La beauté et le style africains, <span className="italic text-[#9a4025]">réinventés.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#533f38] leading-relaxed max-w-2xl font-normal">
              Découvrez l'élégance naturelle de nos soins botaniques du Sahel et la haute couture réalisée dans notre atelier d'Abomey-Calavi (Bénin). Des formules éthiques et des créations uniques pour magnifier votre éclat.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-3 sm:gap-4 items-center">
              <button
                onClick={onExploreCatalog}
                className="px-6 py-3.5 bg-[#9a4025] hover:bg-[#83341d] text-white text-sm font-semibold rounded-full shadow-md hover:shadow-lg transition flex items-center gap-2 group"
              >
                <span>DÉCOUVRIR LE CATALOGUE</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenBespokeModal}
                className="px-6 py-3.5 bg-white hover:bg-[#fff8f5] text-[#3b0900] border border-[#d8c2b5] text-sm font-semibold rounded-full shadow-sm transition"
              >
                SUR-MESURE (ABOMEY-CALAVI)
              </button>
            </div>

            {/* AI Callout Banner */}
            <div className="pt-4">
              <button
                onClick={onOpenAiAdvice}
                className="w-full sm:w-auto p-3.5 bg-white/80 backdrop-blur-sm rounded-2xl border border-[#e8d7cf] flex items-center gap-3 text-left hover:border-[#9a4025] transition group shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-[#9a4025]/10 text-[#9a4025] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#3b0900]">Besoin d'un conseil beauté ou taille ?</p>
                  <p className="text-[11px] text-[#71544a]">Consultez gratuitement notre IA Botanique Ebène & Eclat →</p>
                </div>
              </button>
            </div>

          </div>

          {/* Right Image Feature Mosaic */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-stone-200">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAupNKnnJI8nKtaYLJY-rLrdr2BcX_pYjuorEP9xW435AuFAblL-7dRCBMqxSe4Noq_UBekSS1qIwqWh_MPZQ31KozVc-agfqUlhEwVdWFEJVCaRQWPXNxnuTcEXbZBj9bTMWQ_O0UhXe3dvVKhLKDjLQicm5tmxrfRl6TiCoufXHxpRdQVvWutz8K4NLE3G9Qpnd7nupBkoLNV9Fc5eh5jOmH5vmJqP7T54ijy359zjc7N5xR_7cCcQQ"
                  alt="African Botanical Glow Oil - Ebène & Eclat"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover animate-zoom"
                />
                
                {/* Floating Product Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9a4025]">Édition Limitée</span>
                    <p className="text-sm font-serif-display font-bold text-[#3b0900]">African Botanical Glow Oil</p>
                    <p className="text-xs text-[#71544a]">Huile de Melon du Kalahari & Baobab</p>
                  </div>
                  <span className="text-base font-bold text-[#9a4025]">$64.00</span>
                </div>
              </div>

              {/* Decorative Secondary Image Floating Badge */}
              <div className="hidden sm:block absolute -top-6 -left-6 w-28 h-28 rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-stone-100">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXgwoGgF8dSnpXhXufDof_ux9iJCLyTisqdFYXFv0jSGDTTbOoI7YaVfy5k_EQpGCVQgggg0_Yir1NeXGXS-_2wWpzxAR9o3DU4qEdTyvi5QYLcPVL6FZ9TyU2c_wKDRiFb8ljnLwl7UmldL4ENhhpC2AK0xH0tVKZ2XIhzkdK8i3sNKy3K2rUrPhc1YNRVAJCRBSJ3TGr6OxnFPAcMt3nTYtp1Z9nrHpCVYErCJ8oj-Ynacdo__XaPA"
                  alt="Heritage Raffia Clutch"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

            </div>
          </div>

        </div>

        {/* Value Pillars Footer Bar */}
        <div className="mt-16 pt-8 border-t border-[#e8d7cf] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#ffdbd1] text-[#9a4025] flex items-center justify-center shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-[#3b0900]">100% Ingrédients Éthiques</p>
              <p className="text-[11px] text-[#71544a]">Partenariat direct avec coopératives du Sahel</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#ffdbd1] text-[#9a4025] flex items-center justify-center shrink-0">
              <HeartHandshake size={20} />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-[#3b0900]">Atelier Abomey-Calavi</p>
              <p className="text-[11px] text-[#71544a]">Couture sur-mesure & confection artisanale</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#ffdbd1] text-[#9a4025] flex items-center justify-center shrink-0">
              <Truck size={20} />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-[#3b0900]">Livraison Internationale</p>
              <p className="text-[11px] text-[#71544a]">Offerte dès $100 & suivi WhatsApp direct</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
