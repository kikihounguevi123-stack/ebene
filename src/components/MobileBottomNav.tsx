import React from 'react';
import { Home, Grid, Scissors, Sparkles, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface MobileBottomNavProps {
  currentCategory: string;
  onSelectCategory: (cat: string) => void;
  onOpenCart: () => void;
  onOpenAiAdvice: () => void;
  onOpenBespokeModal: () => void;
  cartItems: CartItem[];
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentCategory,
  onSelectCategory,
  onOpenCart,
  onOpenAiAdvice,
  onOpenBespokeModal,
  cartItems,
}) => {
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#fff8f5]/95 backdrop-blur-md border-t border-[#e8d7cf] px-2 py-2 flex items-center justify-around text-[10px] font-bold text-[#3b0900]">
      
      {/* Home */}
      <button
        onClick={() => onSelectCategory('ALL')}
        className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition ${
          currentCategory === 'ALL' ? 'text-[#9a4025]' : 'text-[#71544a]'
        }`}
      >
        <Home size={18} />
        <span>Accueil</span>
      </button>

      {/* Catalogue */}
      <button
        onClick={() => onSelectCategory('Soins & Huiles')}
        className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition ${
          currentCategory !== 'ALL' && currentCategory !== 'Sur-Mesure' ? 'text-[#9a4025]' : 'text-[#71544a]'
        }`}
      >
        <Grid size={18} />
        <span>Catalogue</span>
      </button>

      {/* Sur-Mesure */}
      <button
        onClick={onOpenBespokeModal}
        className="flex flex-col items-center gap-1 p-1.5 text-[#71544a] hover:text-[#9a4025] rounded-xl transition"
      >
        <Scissors size={18} />
        <span>Sur-Mesure</span>
      </button>

      {/* AI Advice */}
      <button
        onClick={onOpenAiAdvice}
        className="flex flex-col items-center gap-1 p-1.5 text-[#9a4025] rounded-xl transition"
      >
        <Sparkles size={18} className="animate-spin-slow text-[#9a4025]" />
        <span>Conseil IA</span>
      </button>

      {/* Cart */}
      <button
        onClick={onOpenCart}
        className="relative flex flex-col items-center gap-1 p-1.5 text-[#71544a] hover:text-[#9a4025] rounded-xl transition"
      >
        <ShoppingBag size={18} />
        {totalCartCount > 0 && (
          <span className="absolute -top-1 right-2 bg-[#9a4025] text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
            {totalCartCount}
          </span>
        )}
        <span>Panier</span>
      </button>

    </div>
  );
};
