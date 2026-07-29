import React from 'react';
import { Star, Quote, CheckCircle2, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  role: string;
  verifiedPurchase: boolean;
  productMentioned: string;
  comment: string;
  avatarBg: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Aïcha M.',
    location: 'Cotonou, Bénin',
    role: 'Acheteuse vérifiée',
    rating: 5,
    verifiedPurchase: true,
    productMentioned: 'African Botanical Glow Oil',
    comment: 'L’Huile Botanique Éclat Sublime est une véritable révélation pour ma peau exposée au soleil côtier. Mon teint est devenu infiniment plus régulier et radieux en 2 semaines seulement. Et la livraison à Abomey-Calavi a été super rapide !',
    avatarBg: 'bg-[#9a4025]'
  },
  {
    id: '2',
    author: 'Koffi S.',
    location: 'Lomé, Togo',
    role: 'Commanditaire Sur-Mesure',
    rating: 5,
    verifiedPurchase: true,
    productMentioned: 'Mode & Confection Sur-Mesure Kanvo',
    comment: 'J’ai fait confectionner une tenue d’apparat en pagne tissé Kanvo dans leur atelier d’Abomey-Calavi. Les retouches, la prise de mesures via WhatsApp et les finitions sont tout simplement irréprochables. De la haute couture artisanale.',
    avatarBg: 'bg-[#3b0900]'
  },
  {
    id: '3',
    author: 'Fatou K.',
    location: 'Abidjan, Côte d’Ivoire',
    role: 'Acheteuse vérifiée',
    rating: 5,
    verifiedPurchase: true,
    productMentioned: 'Golden Marula Elixir & Écharpe Soie',
    comment: 'L’Écharpe en Soie teinte aux pigments d’ocre et l’Élixir de Marula sont d’une noblesse incroyable. On ressent l’authenticité des soins botaniques et l’amour du travail bien fait. Bravo à toute l’équipe d’Ébène & Éclat !',
    avatarBg: 'bg-[#71544a]'
  }
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-[#fff8f5] via-[#fdf5f0] to-[#f5ece7] relative overflow-hidden border-t border-[#e8d7cf]">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#9a4025_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3b0900]/5 border border-[#3b0900]/10 text-[#3b0900] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={14} className="text-[#9a4025]" />
            <span>Preuve Sociale & Confiance</span>
          </div>

          <h2 className="font-serif-display font-extrabold text-3xl sm:text-4xl text-[#3b0900] tracking-tight">
            Avis de notre <span className="italic text-[#9a4025] font-serif">Cercle d’Éclat</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#533f38] leading-relaxed">
            Découvrez les retours d'expérience authentiques de nos clientes et gentlemen exigeants 
            à travers l'Afrique de l'Ouest.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e8d7cf] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#f5ece7] group-hover:text-[#ffdbd1] transition-colors" />

              <div>
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-[#cca830] text-[#cca830]" />
                  ))}
                  <span className="ml-2 text-xs font-bold text-[#3b0900]">5.0 / 5.0</span>
                </div>

                {/* Comment */}
                <p className="text-sm text-[#3b0900] leading-relaxed italic mb-6 relative z-10 font-sans">
                  "{testimonial.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-[#f5ece7] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${testimonial.avatarBg} text-white font-bold text-sm flex items-center justify-center shadow-inner`}>
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#3b0900] flex items-center gap-1.5">
                      {testimonial.author}
                      {testimonial.verifiedPurchase && (
                        <CheckCircle2 size={14} className="text-emerald-600" title="Achat Vérifié" />
                      )}
                    </h4>
                    <p className="text-[11px] text-[#71544a] flex items-center gap-1">
                      <MapPin size={12} className="text-[#9a4025]" />
                      {testimonial.location}
                    </p>
                  </div>
                </div>

                {/* Tag product */}
                <div className="text-[10px] font-semibold text-[#9a4025] bg-[#fff8f5] px-2.5 py-1 rounded-full border border-[#e8d7cf] text-right max-w-[120px] truncate">
                  {testimonial.productMentioned}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantees & Trust Banner */}
        <div className="mt-12 sm:mt-16 bg-[#3b0900] text-white rounded-3xl p-6 sm:p-8 shadow-xl grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center space-y-2">
            <div className="p-3 bg-white/10 rounded-2xl text-[#ffdbd1]">
              <MapPin size={24} />
            </div>
            <h4 className="font-serif-display font-bold text-base text-[#ffdbd1]">Atelier & Boutique</h4>
            <p className="text-xs text-[#d1b8af] max-w-xs">
              Point de vente physique et atelier de couture à Abomey-Calavi (Bénin).
            </p>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="p-3 bg-white/10 rounded-2xl text-[#ffdbd1]">
              <ShieldCheck size={24} />
            </div>
            <h4 className="font-serif-display font-bold text-base text-[#ffdbd1]">Conseil & Confiance</h4>
            <p className="text-xs text-[#d1b8af] max-w-xs">
              Échangez directement avec nos conseillers via WhatsApp avant toute commande.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="p-3 bg-white/10 rounded-2xl text-[#ffdbd1]">
              <Sparkles size={24} />
            </div>
            <h4 className="font-serif-display font-bold text-base text-[#ffdbd1]">Ingrédients 100% Purs</h4>
            <p className="text-xs text-[#d1b8af] max-w-xs">
              Botaniques pressées à froid et étoffes tissées à la main par nos artisans.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
