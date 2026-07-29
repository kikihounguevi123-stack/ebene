import React, { useState } from 'react';
import { X, Star, ShoppingBag, MessageCircle, Sparkles, Check, ShieldCheck, Leaf } from 'lucide-react';
import { Product } from '../types';
import { getProductWhatsAppLink } from '../utils/whatsapp';
import { formatFcfa } from '../utils/formatters';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, option: string) => void;
  onOpenAiAdvice: () => void;
  onOpenBespokeModal: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenAiAdvice,
  onOpenBespokeModal,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedOption, setSelectedOption] = useState(
    product.volumeOptions?.[0] || product.sizes?.[0] || 'Standard'
  );
  const [activeTab, setActiveTab] = useState<'ritual' | 'ingredients' | 'story'>('ritual');
  const [added, setAdded] = useState(false);

  const options = product.volumeOptions || product.sizes || ['Standard'];

  const handleAddToCart = () => {
    onAddToCart(product, selectedOption);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const whatsAppLink = getProductWhatsAppLink(product, selectedOption);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#fff8f5] rounded-3xl border border-[#e8d7cf] shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md text-[#3b0900] hover:bg-[#9a4025] hover:text-white rounded-full transition shadow-md"
          title="Fermer"
        >
          <X size={20} />
        </button>

        {/* Left Gallery Section */}
        <div className="w-full md:w-1/2 bg-[#f5ece7] p-6 flex flex-col justify-between">
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-inner bg-stone-200">
            <img
              src={selectedImage}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 bg-[#3b0900] text-[#ffdbd1] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {product.badge}
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.galleryImages.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
              {product.galleryImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    selectedImage === img ? 'border-[#9a4025] ring-2 ring-[#9a4025]/30' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Aperçu ${index + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Info Section */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6">
          
          <div>
            <div className="flex items-center justify-between text-xs text-[#71544a] font-semibold uppercase tracking-wider">
              <span>{product.category}</span>
              <div className="flex items-center gap-1 text-[#cca830]">
                <Star size={14} className="fill-[#cca830]" />
                <span className="font-bold text-[#1e1b18]">{product.rating}</span>
                <span className="text-gray-400">({product.reviewsCount} avis)</span>
              </div>
            </div>

            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#3b0900] mt-1">
              {product.title}
            </h2>
            {product.subtitle && (
              <p className="text-sm font-medium text-[#71544a] mt-0.5">{product.subtitle}</p>
            )}

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-[#9a4025]">
                {formatFcfa(product.price)}
              </span>
              {product.priceUsd && (
                <span className="text-xs text-[#71544a] font-medium">
                  (~{product.priceUsd}$)
                </span>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#533f38] leading-relaxed">
            {product.description}
          </p>

          {/* Volume or Size Selection */}
          {options.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#3b0900]">
                {product.volumeOptions ? 'Format / Volume' : 'Taille / Confection'}
              </label>
              <div className="flex flex-wrap gap-2">
                {options.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedOption(option)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl border transition ${
                      selectedOption === option
                        ? 'bg-[#3b0900] text-white border-[#3b0900]'
                        : 'bg-white text-[#533f38] border-[#e8d7cf] hover:border-[#9a4025]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Primary Action Buttons */}
          <div className="space-y-2.5 pt-2">
            
            {/* WhatsApp Direct Order */}
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-[#128C7E] hover:bg-[#0e6c62] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} />
              <span>COMMANDER VIA WHATSAPP ({selectedOption})</span>
            </a>

            {/* Add to Bag */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-3.5 px-4 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-sm ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#9a4025] hover:bg-[#83341d] text-white'
              }`}
            >
              {added ? <Check size={18} /> : <ShoppingBag size={18} />}
              <span>{added ? 'AJOUTÉ AU PANIER !' : 'AJOUTER AU PANIER'}</span>
            </button>

            {/* Custom Tailoring / Bespoke Prompt */}
            {product.isCustomTailoring ? (
              <button
                onClick={() => {
                  onClose();
                  onOpenBespokeModal();
                }}
                className="w-full py-2.5 px-4 bg-[#f5ece7] hover:bg-[#ebd9ce] text-[#3b0900] text-xs font-semibold rounded-xl border border-[#d8c2b5] transition flex items-center justify-center gap-2"
              >
                <span>Prendre RDV & Soumettre mes Mesures (Abomey-Calavi)</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  onOpenAiAdvice();
                }}
                className="w-full py-2.5 px-4 bg-white hover:bg-[#f5ece7] text-[#9a4025] text-xs font-semibold rounded-xl border border-[#e8d7cf] transition flex items-center justify-center gap-2"
              >
                <Sparkles size={16} />
                <span>Demander un conseil d'utilisation à l'IA Botanique</span>
              </button>
            )}

          </div>

          {/* Tabs for Ritual, Ingredients, Story */}
          <div className="pt-4 border-t border-[#e8d7cf] space-y-3">
            <div className="flex gap-4 border-b border-[#e8d7cf] text-xs font-bold uppercase tracking-wider">
              {product.ritualSteps && (
                <button
                  onClick={() => setActiveTab('ritual')}
                  className={`pb-2 border-b-2 transition ${
                    activeTab === 'ritual' ? 'border-[#9a4025] text-[#9a4025]' : 'border-transparent text-gray-400'
                  }`}
                >
                  Rituel Beauté
                </button>
              )}
              {product.ingredients && (
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-2 border-b-2 transition ${
                    activeTab === 'ingredients' ? 'border-[#9a4025] text-[#9a4025]' : 'border-transparent text-gray-400'
                  }`}
                >
                  Ingrédients
                </button>
              )}
              {product.rootsStory && (
                <button
                  onClick={() => setActiveTab('story')}
                  className={`pb-2 border-b-2 transition ${
                    activeTab === 'story' ? 'border-[#9a4025] text-[#9a4025]' : 'border-transparent text-gray-400'
                  }`}
                >
                  Nos Racines
                </button>
              )}
            </div>

            <div className="text-xs text-[#533f38] leading-relaxed">
              {activeTab === 'ritual' && product.ritualSteps && (
                <div className="flex items-start gap-2 bg-[#f5ece7] p-3 rounded-xl">
                  <Sparkles size={16} className="text-[#9a4025] shrink-0 mt-0.5" />
                  <p>{product.ritualSteps}</p>
                </div>
              )}

              {activeTab === 'ingredients' && product.ingredients && (
                <div className="space-y-1">
                  <p className="font-semibold text-[#3b0900] mb-2 flex items-center gap-1">
                    <Leaf size={14} className="text-[#9a4025]" /> 100% Ingrédients Éthiques & Naturels :
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-[#533f38]">
                    {product.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'story' && product.rootsStory && (
                <div className="bg-[#f5ece7] p-3 rounded-xl flex items-start gap-2">
                  <ShieldCheck size={16} className="text-[#9a4025] shrink-0 mt-0.5" />
                  <p>{product.rootsStory}</p>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
