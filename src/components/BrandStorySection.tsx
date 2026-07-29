import React from 'react';
import { Sparkles, HeartHandshake, Sprout, Compass } from 'lucide-react';

export const BrandStorySection: React.FC = () => {
  return (
    <section className="py-16 bg-[#fff8f5] border-t border-[#e8d7cf] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#9a4025] flex items-center gap-1.5">
              <Compass size={14} /> Nos Racines, Notre Éclat
            </span>

            <h2 className="font-serif-display text-3xl sm:text-4xl font-extrabold text-[#3b0900] leading-tight">
              Un hommage aux traditions botaniques et au savoir-faire textile de l'Afrique de l'Ouest.
            </h2>

            <p className="text-xs sm:text-sm text-[#533f38] leading-relaxed">
              Chez <strong className="text-[#9a4025]">Ebène & Eclat</strong>, nous croyons en une beauté authentique et durable. Nos formules cosmétiques préservent la puissance des huiles pures (Melon du Kalahari, Moringa, Marula, Karité) récoltées à la main dans le respect des cycles solaires.
            </p>

            <p className="text-xs sm:text-sm text-[#533f38] leading-relaxed">
              En parallèle, notre atelier d'<strong>Abomey-Calavi au Bénin</strong> perpétue l'art de la couture sur-mesure et du tissage artisanal (Kanvo, Bogolan, Soie). Chaque commande soutient directement nos coopératives d'artisans.
            </p>

            {/* Feature Icons Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-[#f5ece7] rounded-2xl border border-[#e8d7cf] space-y-1">
                <div className="w-8 h-8 rounded-full bg-[#ffdbd1] text-[#9a4025] flex items-center justify-center mb-2">
                  <Sprout size={16} />
                </div>
                <h4 className="font-serif-display font-bold text-xs text-[#3b0900]">100% Botanique Bio</h4>
                <p className="text-[11px] text-[#71544a]">Sans conservateurs synthétiques ni huiles minérales.</p>
              </div>

              <div className="p-4 bg-[#f5ece7] rounded-2xl border border-[#e8d7cf] space-y-1">
                <div className="w-8 h-8 rounded-full bg-[#ffdbd1] text-[#9a4025] flex items-center justify-center mb-2">
                  <HeartHandshake size={16} />
                </div>
                <h4 className="font-serif-display font-bold text-xs text-[#3b0900]">Commerce Équitable</h4>
                <p className="text-[11px] text-[#71544a]">Rémunération juste de nos artisanes et tisserands.</p>
              </div>
            </div>

          </div>

          {/* Right Image Feature Mosaic */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-white aspect-[3/4]">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLwYc02pUJgW_LYhOnHLZ0C7dz7tTk3XHSarl7B_os4MVVt5wdqv0JoRF18aTORnFxINP8-LXcs7PNLWKU7h_W9KBMdIhf9uSDZvD_vB38dpE2LTunkp9sPm5RvnJKNhpTimdUcuDMPJkPJQUgWHonRPUf03rD3nCvIBBB_mKdZRwmKffC5BTfoLnDcWBx9ody1n87LY89WDydJ0lPWZzWXRKqAsC3wlCsEtJ_oLX546nGQyVk0PogwA"
                    alt="Rituel de beauté naturelle"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-white aspect-[3/4]">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBajzRBNTbGTPRbSqjh0Zu_XlxghFa1Kdb8fHTZAGVjJhXWe-yhv2SfSC8sv8zQzhiDxVcHq85EoL5w1m6LOliMVoJBAbC1c5WobR2-eHLCIY-sgv0GL05Qg6bqgt4cSk5s5zi-1ljkfWm7nIB3lCxj1PTrO-YW72y85Rzooz0pyJghpSdA-mHN6TRZSNf4S_6QGQnS1b2JarNmT72oRh1SmcY3RezxGQH74Qmz2fuvr3WDQQYyznO_Fg"
                    alt="Atelier couture Abomey-Calavi"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
