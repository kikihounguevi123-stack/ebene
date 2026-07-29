import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, Truck, ArrowRight, Tag, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';
import { getCartWhatsAppLink } from '../utils/whatsapp';
import { formatFcfa } from '../utils/formatters';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, option: string, delta: number) => void;
  onRemoveItem: (productId: string, option: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 50000; // 50 000 FCFA
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 2500;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const grandTotal = subtotal - discountAmount + shippingCost;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'ECLAT10') {
      setDiscountPercent(10);
      setPromoApplied(true);
    } else {
      alert("Code promo non valide. Essayez 'ECLAT10' pour 10% de réduction.");
    }
  };

  const whatsAppLink = getCartWhatsAppLink(cartItems, grandTotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#fff8f5] border-l border-[#e8d7cf] shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-6 bg-[#3b0900] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-[#ffdbd1]" />
              <h2 className="font-serif-display font-bold text-xl text-[#ffdbd1]">
                Votre Panier d'Éclat
              </h2>
              <span className="text-xs font-semibold bg-[#9a4025] px-2 py-0.5 rounded-full text-white">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-[#f5ece7] p-4 border-b border-[#e8d7cf] text-xs space-y-2">
            <div className="flex items-center justify-between text-[#3b0900] font-semibold">
              <span className="flex items-center gap-1.5">
                <Truck size={16} className="text-[#9a4025]" />
                {amountToFreeShipping === 0
                  ? 'Félicitations ! Livraison gratuite activée 🎉'
                  : `Plus que ${formatFcfa(amountToFreeShipping)} pour la livraison gratuite`}
              </span>
            </div>
            <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#9a4025] transition-all duration-500"
                style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 rounded-full bg-[#f5ece7] text-[#9a4025] flex items-center justify-center">
                  <ShoppingBag size={32} />
                </div>
                <div>
                  <h3 className="font-serif-display font-bold text-lg text-[#3b0900]">Votre panier est vide</h3>
                  <p className="text-xs text-[#71544a] mt-1">
                    Explorez notre collection de soins botaniques et pièces d'atelier.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#9a4025] text-white text-xs font-semibold rounded-full hover:bg-[#83341d] transition"
                >
                  DECOUVRIR NOS PRODUITS
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedOption}`}
                  className="flex gap-4 p-3 bg-white rounded-2xl border border-[#e8d7cf] shadow-sm items-center"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover bg-[#f5ece7] shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif-display font-bold text-xs text-[#3b0900] truncate">
                      {item.product.title}
                    </h4>
                    <p className="text-[10px] text-[#71544a] font-medium">
                      Option : <span className="text-[#9a4025] font-bold">{item.selectedOption}</span>
                    </p>
                    <p className="text-xs font-bold text-[#9a4025] mt-1">
                      {formatFcfa(item.product.price * item.quantity)}
                    </p>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-[#e8d7cf] rounded-lg bg-[#f5ece7]">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedOption, -1)}
                        className="p-1 text-[#3b0900] hover:bg-stone-300 rounded-l-lg"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2 text-xs font-bold text-[#3b0900]">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedOption, 1)}
                        className="p-1 text-[#3b0900] hover:bg-stone-300 rounded-r-lg"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id, item.selectedOption)}
                      className="p-1 text-gray-400 hover:text-red-600 transition"
                      title="Supprimer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Order Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-white border-t border-[#e8d7cf] space-y-4">
              
              {/* Promo code input */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Code promo (ex: ECLAT10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs bg-[#f5ece7]/60 border border-[#e8d7cf] rounded-xl text-[#1e1b18]"
                  />
                </div>
                <button
                  onClick={handleApplyPromo}
                  className="px-3 py-2 bg-[#3b0900] text-white text-xs font-bold rounded-xl hover:bg-[#533f38] transition"
                >
                  Appliquer
                </button>
              </div>

              {promoApplied && (
                <p className="text-[10px] text-emerald-600 font-bold">
                  ✓ Code ECLAT10 appliqué (-10%)
                </p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#533f38] pt-2 border-t border-[#f5ece7]">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span className="font-semibold">{formatFcfa(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Réduction (-10%)</span>
                    <span>-{formatFcfa(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Livraison</span>
                  <span>{shippingCost === 0 ? 'Offerte' : formatFcfa(shippingCost)}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#3b0900] pt-2 border-t border-[#e8d7cf]">
                  <span>Total estimé</span>
                  <span className="text-[#9a4025]">{formatFcfa(grandTotal)}</span>
                </div>
              </div>

              {/* Direct WhatsApp Checkout */}
              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-4 bg-[#128C7E] hover:bg-[#0e6c62] text-white text-xs font-bold rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                <span>COMMANDER VIA WHATSAPP ({formatFcfa(grandTotal)})</span>
              </a>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
