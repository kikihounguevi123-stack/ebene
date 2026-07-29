import React, { useState } from 'react';
import { Mail, MessageCircle, MapPin, Heart, ArrowRight } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (category: string) => void;
  onOpenBespokeModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenBespokeModal,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#3b0900] text-[#ffdbd1] pt-16 pb-24 lg:pb-12 border-t border-[#9a4025]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Newsletter Section */}
        <div className="bg-[#9a4025]/30 p-8 rounded-3xl border border-[#9a4025]/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif-display font-bold text-2xl text-white">
              Rejoignez le Cercle d'Éclat
            </h3>
            <p className="text-xs text-[#ffdbd1]/80 max-w-md">
              Inscrivez-vous pour recevoir nos rituels botaniques secrets, invitations privées et offres sur-mesure.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex items-center gap-2">
            {subscribed ? (
              <p className="text-xs text-emerald-400 font-bold bg-emerald-950/60 px-4 py-3 rounded-2xl border border-emerald-500/40">
                ✓ Merci ! Vous faites désormais partie du Cercle d'Éclat.
              </p>
            ) : (
              <>
                <div className="relative flex-1 md:w-72">
                  <Mail size={16} className="absolute left-3 top-3.5 text-gray-400" />
                  <input
                    type="email"
                    required
                    placeholder="Votre adresse email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 bg-[#fff8f5]/10 border border-[#9a4025] rounded-2xl text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#ffdbd1]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#9a4025] hover:bg-[#b04a2d] text-white text-xs font-bold rounded-2xl transition shadow-md shrink-0 flex items-center gap-1"
                >
                  <span>S'inscrire</span>
                  <ArrowRight size={14} />
                </button>
              </>
            )}
          </form>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          
          {/* Brand Column */}
          <div className="space-y-3">
            <h4 className="font-serif-display text-xl font-bold text-white tracking-wide">
              EBÈNE & ECLAT
            </h4>
            <p className="text-[#ffdbd1]/70 leading-relaxed">
              L'élégance biologique et la beauté africaine réinventée. Cosmétiques 100% naturels & confection sur-mesure d'Afrique de l'Ouest.
            </p>
            <div className="flex items-center gap-2 pt-2 text-[11px] text-[#cca830]">
              <MapPin size={14} />
              <span>Atelier principal : Abomey-Calavi (Bénin)</span>
            </div>
          </div>

          {/* Collections Column */}
          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-white">Nos Collections</h5>
            <ul className="space-y-2 text-[#ffdbd1]/80">
              <li>
                <button onClick={() => onSelectCategory('Soins & Huiles')} className="hover:text-white transition">
                  Soins & Huiles Botaniques
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Confection & Tissus')} className="hover:text-white transition">
                  Confection & Tissus Artisanaux
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Bijoux & Accessoires')} className="hover:text-white transition">
                  Bijoux & Accessoires
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Sur-Mesure')} className="hover:text-white transition">
                  Sur-Mesure (Abomey-Calavi)
                </button>
              </li>
            </ul>
          </div>

          {/* Bespoke Atelier Column */}
          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-white">L'Atelier Sur-Mesure</h5>
            <p className="text-[#ffdbd1]/70 leading-relaxed">
              Prenez rendez-vous directement pour vos essayages ou soumettez vos mesures pour une création personnalisée.
            </p>
            <button
              onClick={onOpenBespokeModal}
              className="px-4 py-2.5 bg-[#fff8f5]/10 hover:bg-[#fff8f5]/20 text-white font-bold rounded-xl border border-[#9a4025] transition inline-block"
            >
              Demande de Sur-Mesure →
            </button>
          </div>

          {/* Contact & WhatsApp */}
          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-white">Service Client</h5>
            <p className="text-[#ffdbd1]/70">
              Notre équipe est à votre disposition 7j/7 sur WhatsApp pour vos commandes et conseils.
            </p>
            <a
              href="https://wa.me/22900000000?text=Bonjour%20Eb%C3%A8ne%20%26%20Eclat%20%E2%9C%A8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#128C7E] hover:bg-[#0e6c62] text-white font-bold rounded-xl transition shadow-sm"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Direct</span>
            </a>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-[#9a4025]/40 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#ffdbd1]/60 gap-4">
          <p>© {new Date().getFullYear()} Ebène & Eclat. Tous droits réservés.</p>
          <div className="flex items-center gap-1">
            <span>Fait avec passion et tradition en Afrique de l'Ouest</span>
            <Heart size={12} className="text-[#9a4025] fill-[#9a4025]" />
          </div>
        </div>

      </div>
    </footer>
  );
};
