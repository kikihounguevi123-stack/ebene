import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BespokeTailoringModal } from './components/BespokeTailoringModal';
import { AiAdviceModal } from './components/AiAdviceModal';
import { CartDrawer } from './components/CartDrawer';
import { BrandStorySection } from './components/BrandStorySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import bespokeImage from './assets/images/bespoke_kanvo_bogolan_1785328834315.jpg';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PRODUCTS } from './data/products';
import { Product, CartItem } from './types';
import { Sparkles, Scissors, ShieldCheck, Filter, ArrowUpDown, SlidersHorizontal, RefreshCw } from 'lucide-react';

export default function App() {
  const [currentCategory, setCurrentCategory] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAiAdviceOpen, setIsAiAdviceOpen] = useState<boolean>(false);
  const [isBespokeModalOpen, setIsBespokeModalOpen] = useState<boolean>(false);

  // Cart state stored in localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('ebene_eclat_cart');
      return saved ? JSON.parse(saved) : [
        // Seed default item in cart for an instant warm experience
        { product: PRODUCTS[0], selectedOption: '30ml', quantity: 1 }
      ];
    } catch {
      return [{ product: PRODUCTS[0], selectedOption: '30ml', quantity: 1 }];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ebene_eclat_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Could not save cart to localStorage', e);
    }
  }, [cartItems]);

  // Cart Handlers
  const handleAddToCart = (product: Product, option: string = 'Standard') => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedOption === option
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { product, selectedOption: option, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, option: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId && item.selectedOption === option) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (productId: string, option: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedOption === option))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Filter & Sort Products
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory =
      currentCategory === 'ALL' || p.category === currentCategory;

    const matchesSearch =
      !searchTerm.trim() ||
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.subtitle && p.subtitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // 'featured' default order
  });

  const scrollToCatalog = () => {
    const catalogElement = document.getElementById('catalogue-section');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fff8f5] flex flex-col font-sans selection:bg-[#ffdbd1] selection:text-[#3b0900]">
      
      {/* Header */}
      <Header
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAiAdvice={() => setIsAiAdviceOpen(true)}
        onOpenBespokeModal={() => setIsBespokeModalOpen(true)}
        currentCategory={currentCategory}
        onSelectCategory={(cat) => {
          setCurrentCategory(cat);
          if (cat !== 'ALL') scrollToCatalog();
        }}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      {/* Hero Section */}
      <HeroSection
        onExploreCatalog={scrollToCatalog}
        onOpenBespokeModal={() => setIsBespokeModalOpen(true)}
        onOpenAiAdvice={() => setIsAiAdviceOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        
        {/* Category Feature Cards Shortcuts */}
        <section className="py-12 bg-white border-b border-[#e8d7cf]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Soins Botaniques */}
              <div
                onClick={() => {
                  setCurrentCategory('Soins & Huiles');
                  scrollToCatalog();
                }}
                className="group relative rounded-3xl overflow-hidden aspect-[16/9] md:aspect-[4/3] border border-[#e8d7cf] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAupNKnnJI8nKtaYLJY-rLrdr2BcX_pYjuorEP9xW435AuFAblL-7dRCBMqxSe4Noq_UBekSS1qIwqWh_MPZQ31KozVc-agfqUlhEwVdWFEJVCaRQWPXNxnuTcEXbZBj9bTMWQ_O0UhXe3dvVKhLKDjLQicm5tmxrfRl6TiCoufXHxpRdQVvWutz8K4NLE3G9Qpnd7nupBkoLNV9Fc5eh5jOmH5vmJqP7T54ijy359zjc7N5xR_7cCcQQ"
                  alt="Soins & Huiles Botaniques"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#ffdbd1]">Botanique Pure</span>
                  <h3 className="font-serif-display text-2xl font-bold">Soins & Huiles du Sahel</h3>
                  <p className="text-xs text-stone-200 mt-1">Huiles de Melon, Moringa, Marula & Karité fouetté.</p>
                </div>
              </div>

              {/* Card 2: Confection Sur-Mesure */}
              <div
                onClick={() => setIsBespokeModalOpen(true)}
                className="group relative rounded-3xl overflow-hidden aspect-[16/9] md:aspect-[4/3] border border-[#e8d7cf] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={bespokeImage}
                  alt="Confection Sur-Mesure Atelier Abomey-Calavi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3b0900]/90 via-[#3b0900]/40 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#cca830] flex items-center gap-1">
                    <Scissors size={12} /> Atelier Abomey-Calavi
                  </span>
                  <h3 className="font-serif-display text-2xl font-bold">Mode Sur-Mesure</h3>
                  <p className="text-xs text-stone-200 mt-1">Confection sur mensuration & pagnes tissés Kanvo.</p>
                </div>
              </div>

              {/* Card 3: Accessoires & Bogolan */}
              <div
                onClick={() => {
                  setCurrentCategory('Confection & Tissus');
                  scrollToCatalog();
                }}
                className="group relative rounded-3xl overflow-hidden aspect-[16/9] md:aspect-[4/3] border border-[#e8d7cf] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXgwoGgF8dSnpXhXufDof_ux9iJCLyTisqdFYXFv0jSGDTTbOoI7YaVfy5k_EQpGCVQgggg0_Yir1NeXGXS-_2wWpzxAR9o3DU4qEdTyvi5QYLcPVL6FZ9TyU2c_wKDRiFb8ljnLwl7UmldL4ENhhpC2AK0xH0tVKZ2XIhzkdK8i3sNKy3K2rUrPhc1YNRVAJCRBSJ3TGr6OxnFPAcMt3nTYtp1Z9nrHpCVYErCJ8oj-Ynacdo__XaPA"
                  alt="Accessoires et étoffes d'Afrique"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#ffdbd1]">Artisanat d'Art</span>
                  <h3 className="font-serif-display text-2xl font-bold">Étoffes & Accessoires</h3>
                  <p className="text-xs text-stone-200 mt-1">Pochettes en Raffia, étoles en Soie et Bogolan.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="catalogue-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Header & Filter Controls Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e8d7cf] pb-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#9a4025]">Collection Exclusive</span>
              <h2 className="font-serif-display text-3xl font-bold text-[#3b0900] mt-1">
                {currentCategory === 'ALL' ? 'Tous nos trésors' : currentCategory}
              </h2>
              <p className="text-xs text-[#71544a] mt-1">
                {filteredProducts.length} article(s) trouvé(s)
              </p>
            </div>

            {/* Filters and Sorting */}
            <div className="flex flex-wrap items-center gap-3">
              
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar py-1">
                {['ALL', 'Soins & Huiles', 'Confection & Tissus', 'Sur-Mesure'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCurrentCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                      currentCategory === cat
                        ? 'bg-[#9a4025] text-white shadow-sm'
                        : 'bg-[#f5ece7] text-[#533f38] hover:bg-[#ebd9ce]'
                    }`}
                  >
                    {cat === 'ALL' ? 'Tous' : cat}
                  </button>
                ))}
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 bg-white border border-[#e8d7cf] rounded-full px-3 py-1.5 text-xs font-semibold text-[#3b0900]">
                <ArrowUpDown size={14} className="text-[#9a4025]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border-none focus:outline-none cursor-pointer pr-1 text-xs"
                >
                  <option value="featured">Nouveautés & En Vedette</option>
                  <option value="price-asc">Prix : croissant</option>
                  <option value="price-desc">Prix : décroissant</option>
                  <option value="rating">Les mieux notés ★</option>
                </select>
              </div>

            </div>
          </div>

          {/* Active Search / Filter Banner */}
          {searchTerm && (
            <div className="flex items-center justify-between p-3 bg-[#f5ece7] rounded-xl border border-[#e8d7cf] text-xs text-[#3b0900]">
              <span>Recherche pour : <strong className="text-[#9a4025]">"{searchTerm}"</strong></span>
              <button
                onClick={() => setSearchTerm('')}
                className="text-xs underline font-semibold text-[#9a4025] hover:text-[#83341d]"
              >
                Réinitialiser la recherche
              </button>
            </div>
          )}

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-serif-display font-bold text-xl text-[#3b0900]">
                Aucun produit ne correspond à votre recherche.
              </p>
              <button
                onClick={() => {
                  setCurrentCategory('ALL');
                  setSearchTerm('');
                }}
                className="px-6 py-2.5 bg-[#9a4025] text-white text-xs font-semibold rounded-full hover:bg-[#83341d] transition"
              >
                Réinitialiser tous les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}

        </section>

        {/* Brand Story Section */}
        <BrandStorySection />

        {/* Social Proof / Testimonials Section */}
        <TestimonialsSection />

      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setCurrentCategory(cat);
          scrollToCatalog();
        }}
        onOpenBespokeModal={() => setIsBespokeModalOpen(true)}
      />

      {/* Mobile Bottom Toolbar */}
      <MobileBottomNav
        currentCategory={currentCategory}
        onSelectCategory={(cat) => {
          setCurrentCategory(cat);
          scrollToCatalog();
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAiAdvice={() => setIsAiAdviceOpen(true)}
        onOpenBespokeModal={() => setIsBespokeModalOpen(true)}
        cartItems={cartItems}
      />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenAiAdvice={() => setIsAiAdviceOpen(true)}
        onOpenBespokeModal={() => setIsBespokeModalOpen(true)}
      />

      <BespokeTailoringModal
        isOpen={isBespokeModalOpen}
        onClose={() => setIsBespokeModalOpen(false)}
      />

      <AiAdviceModal
        isOpen={isAiAdviceOpen}
        onClose={() => setIsAiAdviceOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
