import React, { useState } from 'react';
import { X, Scissors, MessageCircle, MapPin, CheckCircle } from 'lucide-react';
import { CustomBespokeRequest } from '../types';
import { getBespokeWhatsAppLink } from '../utils/whatsapp';

interface BespokeTailoringModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BespokeTailoringModal: React.FC<BespokeTailoringModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const [form, setForm] = useState<CustomBespokeRequest>({
    fullName: '',
    phoneWhatsApp: '',
    city: 'Abomey-Calavi',
    garmentType: 'Ensemble Pagne Tissé Kanvo',
    fabricChoice: 'Kanvo Tissé Main (Bénin)',
    chestBust: '',
    waist: '',
    hips: '',
    height: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const whatsAppLink = getBespokeWhatsAppLink(form);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-2xl bg-[#fff8f5] rounded-3xl border border-[#e8d7cf] shadow-2xl overflow-hidden my-8 p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#3b0900] hover:bg-[#f5ece7] rounded-full transition"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#9a4025]/10 text-[#9a4025] flex items-center justify-center shrink-0">
            <Scissors size={24} />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#9a4025] flex items-center gap-1">
              <MapPin size={12} /> Atelier d'Abomey-Calavi (Bénin)
            </span>
            <h2 className="font-serif-display text-2xl font-bold text-[#3b0900]">
              Confection sur-mesure
            </h2>
          </div>
        </div>

        <p className="text-xs text-[#533f38] mb-6 leading-relaxed">
          Remplissez ce formulaire d'essayage. Nos maîtres couturiers d'Abomey-Calavi confectionneront votre tenue selon vos mensurations exactes.
        </p>

        {/* Form Grid */}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4 text-xs">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#3b0900] mb-1">Nom & Prénom *</label>
              <input
                type="text"
                name="fullName"
                required
                value={form.fullName}
                onChange={handleChange}
                placeholder="Ex: Amina Lawson"
                className="w-full p-3 bg-white border border-[#e8d7cf] rounded-xl focus:ring-1 focus:ring-[#9a4025] text-[#1e1b18]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#3b0900] mb-1">Ville / Localité *</label>
              <select
                name="city"
                value={form.city}
                onChange={handleChange}
                className="w-full p-3 bg-white border border-[#e8d7cf] rounded-xl focus:ring-1 focus:ring-[#9a4025] text-[#1e1b18]"
              >
                <option value="Abomey-Calavi">Abomey-Calavi (Bénin)</option>
                <option value="Cotonou">Cotonou (Bénin)</option>
                <option value="Porto-Novo">Porto-Novo (Bénin)</option>
                <option value="Parakou">Parakou (Bénin)</option>
                <option value="International">Autre / International</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#3b0900] mb-1">Type de vêtement</label>
              <select
                name="garmentType"
                value={form.garmentType}
                onChange={handleChange}
                className="w-full p-3 bg-white border border-[#e8d7cf] rounded-xl focus:ring-1 focus:ring-[#9a4025] text-[#1e1b18]"
              >
                <option value="Ensemble Pagne Tissé Kanvo">Ensemble Pagne Tissé Kanvo</option>
                <option value="Robe de Soirée Haute Couture">Robe de Soirée Haute Couture</option>
                <option value="Agbada Royal mixte">Agbada Royal d'apparat</option>
                <option value="Tailleur Soie & Bogolan">Tailleur Soie & Bogolan</option>
                <option value="Tenue de Mariage Traditionnel">Tenue de Mariage Traditionnel</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#3b0900] mb-1">Choix du tissu</label>
              <select
                name="fabricChoice"
                value={form.fabricChoice}
                onChange={handleChange}
                className="w-full p-3 bg-white border border-[#e8d7cf] rounded-xl focus:ring-1 focus:ring-[#9a4025] text-[#1e1b18]"
              >
                <option value="Kanvo Tissé Main (Bénin)">Kanvo Tissé Main (Bénin)</option>
                <option value="Soie Naturelle Teinte Ocre">Soie Naturelle Teinte Ocre</option>
                <option value="Bogolan Traditionnel du Mali">Bogolan Traditionnel du Mali</option>
                <option value="Wax Hollandais Haute Qualité">Wax Hollandais Luxe</option>
              </select>
            </div>
          </div>

          {/* Measurements Section */}
          <div className="pt-2 border-t border-[#e8d7cf]">
            <p className="font-bold text-[#3b0900] mb-2 text-xs uppercase tracking-wider">
              Mesures (Optionnel ou à prendre lors du RDV)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[10px] font-semibold text-[#71544a] mb-1">Poitrine (cm)</label>
                <input
                  type="text"
                  name="chestBust"
                  value={form.chestBust}
                  onChange={handleChange}
                  placeholder="ex: 90"
                  className="w-full p-2.5 bg-white border border-[#e8d7cf] rounded-xl text-center"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-[#71544a] mb-1">Taille (cm)</label>
                <input
                  type="text"
                  name="waist"
                  value={form.waist}
                  onChange={handleChange}
                  placeholder="ex: 72"
                  className="w-full p-2.5 bg-white border border-[#e8d7cf] rounded-xl text-center"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-[#71544a] mb-1">Hanches (cm)</label>
                <input
                  type="text"
                  name="hips"
                  value={form.hips}
                  onChange={handleChange}
                  placeholder="ex: 98"
                  className="w-full p-2.5 bg-white border border-[#e8d7cf] rounded-xl text-center"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-[#71544a] mb-1">Stature (cm)</label>
                <input
                  type="text"
                  name="height"
                  value={form.height}
                  onChange={handleChange}
                  placeholder="ex: 170"
                  className="w-full p-2.5 bg-white border border-[#e8d7cf] rounded-xl text-center"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#3b0900] mb-1">Notes / Détails de style</label>
            <textarea
              name="notes"
              rows={2}
              value={form.notes}
              onChange={handleChange}
              placeholder="Précisez la couleur souhaitée, la longueur ou vos préférences d'essayage à l'atelier d'Abomey-Calavi..."
              className="w-full p-3 bg-white border border-[#e8d7cf] rounded-xl text-[#1e1b18]"
            ></textarea>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="w-full py-4 px-6 bg-[#128C7E] hover:bg-[#0e6c62] text-white text-xs font-bold rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} />
              <span>ENVOYER LA DEMANDE DE SUR-MESURE SUR WHATSAPP</span>
            </a>
          </div>

        </form>

      </div>
    </div>
  );
};
