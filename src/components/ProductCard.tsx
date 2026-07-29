import React, { useState } from 'react';
import { Star, Eye, ShoppingBag, MessageCircle, Check } from 'lucide-react';
import { Product } from '../types';
import { getProductWhatsAppLink } from '../utils/whatsapp';
import { formatFcfa } from '../utils/formatters';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, option?: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
}) => {
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultOption = product.volumeOptions?.[0] || product.sizes?.[0] || 'Standard';
    onAddToCart(product, defaultOption);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const whatsAppLink = getProductWhatsAppLink(product, product.volumeOptions?.[0] || product.sizes?.[0]);

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group bg-white rounded-2xl border border-[#e8d7cf] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Product Image Frame */}
      <div className="relative aspect-square overflow-hidden bg-[#f5ece7]">
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[#3b0900] text-[#ffdbd1] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            {product.badge}
          </div>
        )}

        {/* Quick View Button Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="p-3 bg-white text-[#3b0900] rounded-full shadow-lg hover:bg-[#9a4025] hover:text-white transition transform hover:scale-110"
            title="Aperçu rapide"
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#71544a] font-semibold uppercase tracking-wider mb-1">
            <span>{product.category}</span>
            <div className="flex items-center gap-1 text-[#cca830]">
              <Star size={12} className="fill-[#cca830]" />
              <span className="font-bold text-[#1e1b18]">{product.rating}</span>
              <span className="text-gray-400">({product.reviewsCount})</span>
            </div>
          </div>

          <h3 className="font-serif-display font-bold text-lg text-[#3b0900] group-hover:text-[#9a4025] transition-colors line-clamp-1">
            {product.title}
          </h3>

          {product.subtitle && (
            <p className="text-xs text-[#71544a] line-clamp-1">{product.subtitle}</p>
          )}
        </div>

        <div className="pt-2 border-t border-[#f5ece7] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#71544a] block">Prix</span>
            <span className="text-base sm:text-lg font-bold text-[#9a4025]">
              {formatFcfa(product.price)}
            </span>
            {product.priceUsd && (
              <span className="text-[10px] text-[#71544a] ml-1 font-medium hidden sm:inline">
                (~{product.priceUsd}$)
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            {/* WhatsApp Direct Order Button */}
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#128C7E] hover:bg-[#0e6c62] text-white rounded-xl shadow-sm transition flex items-center justify-center"
              title="Commander direct via WhatsApp"
            >
              <MessageCircle size={16} />
            </a>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className={`px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow-sm ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#9a4025] hover:bg-[#83341d] text-white'
              }`}
              title="Ajouter au panier"
            >
              {added ? <Check size={16} /> : <ShoppingBag size={16} />}
              <span className="hidden sm:inline">{added ? 'Ajouté !' : 'Panier'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
