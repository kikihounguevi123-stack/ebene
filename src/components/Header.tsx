import React, { useState } from 'react';
import { ShoppingBag, Search, Sparkles, Menu, X, MessageCircle, Scissors } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenAiAdvice: () => void;
  onOpenBespokeModal: () => void;
  currentCategory: string;
  onSelectCategory: (category: string) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartItems,
  onOpenCart,
  onOpenAiAdvice,
  onOpenBespokeModal,
  currentCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const categories = [
    { name: 'Tous les produits', value: 'ALL' },
    { name: 'Soins & Huiles', value: 'Soins & Huiles' },
    { name: 'Confection & Tissus', value: 'Confection & Tissus' },
    { name: 'Bijoux & Accessoires', value: 'Bijoux & Accessoires' },
    { name: 'Sur-Mesure (Calavi)', value: 'Sur-Mesure' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#fff8f5]/95 backdrop-blur-md border-b border-[#e8d7cf] transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-[#3b0900] text-[#ffdbd1] text-[11px] font-medium tracking-widest py-1.5 px-4 text-center flex items-center justify-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#cca830] animate-pulse"></span>
        <span>LIVRAISON EXPRESS OFFERTE DÈS $100 D'ACHAT • SOUCIEUX DE LA TERRE & DE VOS RACINES</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#3b0900] hover:bg-[#f5ece7] rounded-lg transition"
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Brand Logo */}
          <div className="flex-1 md:flex-initial text-center md:text-left">
            <button
              onClick={() => onSelectCategory('ALL')}
              className="inline-block text-left group focus:outline-none"
            >
              <h1 className="font-serif-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3b0900] group-hover:text-[#9a4025] transition-colors">
                EBÈNE & ECLAT
              </h1>
              <p className="text-[10px] tracking-[0.25em] text-[#71544a] font-semibold uppercase -mt-1">
                Cosmétiques & Confection
              </p>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 text-xs font-semibold uppercase tracking-wider text-[#3b0900]">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => onSelectCategory(cat.value)}
                className={`py-2 border-b-2 transition-all ${
                  currentCategory === cat.value
                    ? 'border-[#9a4025] text-[#9a4025]'
                    : 'border-transparent text-[#533f38] hover:text-[#9a4025]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </nav>

          {/* Actions Bar */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Search Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowSearch(!showSearch)}
                className="p-2 text-[#3b0900] hover:bg-[#f5ece7] rounded-full transition"
                title="Rechercher"
              >
                <Search size={20} />
              </button>
              
              {showSearch && (
                <div className="absolute right-0 top-12 w-64 sm:w-80 bg-white border border-[#e8d7cf] rounded-xl shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      placeholder="Rechercher une huile, un tissu, une tenue..."
                      value={searchTerm}
                      onChange={(e) => onSearchChange(e.target.value)}
                      className="w-full pl-3 pr-8 py-2 text-xs bg-[#f5ece7]/50 rounded-lg border-none focus:ring-1 focus:ring-[#9a4025] text-[#1e1b18]"
                      autoFocus
                    />
                    {searchTerm && (
                      <button
                        onClick={() => onSearchChange('')}
                        className="absolute right-2 text-gray-400 hover:text-gray-600"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bespoke Tailoring Shortcut */}
            <button
              onClick={onOpenBespokeModal}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-[#f5ece7] hover:bg-[#ebd9ce] text-[#3b0900] text-xs font-semibold rounded-full border border-[#d8c2b5] transition"
              title="Couture sur-mesure Abomey-Calavi"
            >
              <Scissors size={14} className="text-[#9a4025]" />
              <span>Sur-Mesure</span>
            </button>

            {/* AI Advisor Trigger */}
            <button
              onClick={onOpenAiAdvice}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#9a4025] hover:bg-[#83341d] text-white text-xs font-medium rounded-full shadow-sm transition"
              title="Conseiller beauté IA"
            >
              <Sparkles size={14} className="animate-spin-slow text-[#ffdbd1]" />
              <span className="hidden sm:inline">Conseil IA</span>
            </button>

            {/* Direct WhatsApp Contact Button */}
            <a
              href="https://wa.me/22900000000?text=Bonjour%20Eb%C3%A8ne%20%26%20Eclat%20%E2%9C%A8%2C%20je%20souhaite%20des%20informations%20sur%20vos%20produits."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#128C7E] hover:bg-[#e8f5e9] rounded-full transition"
              title="Commander via WhatsApp"
            >
              <MessageCircle size={22} className="fill-[#128C7E]/10" />
            </a>

            {/* Cart Icon & Badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-[#3b0900] hover:bg-[#f5ece7] rounded-full transition"
              title="Panier"
            >
              <ShoppingBag size={22} />
              {totalCartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#9a4025] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#fff8f5]">
                  {totalCartCount}
                </span>
              )}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#fff8f5] border-b border-[#e8d7cf] px-4 pt-2 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#71544a]">Collections</p>
          <div className="flex flex-col space-y-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  onSelectCategory(cat.value);
                  setMobileMenuOpen(false);
                }}
                className={`text-left text-sm font-semibold py-2 px-3 rounded-lg transition ${
                  currentCategory === cat.value
                    ? 'bg-[#9a4025] text-white'
                    : 'text-[#3b0900] hover:bg-[#f5ece7]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-[#e8d7cf] flex flex-col space-y-2">
            <button
              onClick={() => {
                onOpenBespokeModal();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 py-2 px-3 text-sm font-medium text-[#3b0900] bg-[#f5ece7] rounded-lg"
            >
              <Scissors size={18} className="text-[#9a4025]" />
              <span>Confection Sur-Mesure (Atelier Abomey-Calavi)</span>
            </button>
            <button
              onClick={() => {
                onOpenAiAdvice();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 py-2 px-3 text-sm font-medium text-white bg-[#9a4025] rounded-lg"
            >
              <Sparkles size={18} />
              <span>Demander un Conseil Beauté IA</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
