import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User, RefreshCw, ShoppingBag } from 'lucide-react';
import { AdviceMessage, Product } from '../types';
import { PRODUCTS } from '../data/products';

interface AiAdviceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const AiAdviceModal: React.FC<AiAdviceModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<AdviceMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: "Bienvenue dans l'espace Conseil Botanique & Confection Ebène & Eclat ✨. Je suis votre guide virtuel. Parlez-moi de votre type de peau, de vos préoccupations ou de vos envies de tenues sur-mesure pour recevoir mes recommandations personnalisées.",
      timestamp: 'À l\'instant',
      suggestedProducts: [PRODUCTS[0], PRODUCTS[1], PRODUCTS[11]],
    }
  ]);

  const presetQuestions = [
    "Quelle huile choisir pour illuminer mon teint ?",
    "Routine pour peau mixte ou hyperpigmentation",
    "Comment se déroule la confection sur-mesure à Abomey-Calavi ?",
    "Quels sont les bienfaits du beurre de karité artisanal ?",
  ];

  const handleSend = async (customQuery?: string) => {
    const query = customQuery || input;
    if (!query.trim() || loading) return;

    const userMsg: AdviceMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userQuery: query }),
      });

      const data = await res.json();

      // Find suggested products based on response
      const matchedProducts = PRODUCTS.filter(p => 
        data.response.toLowerCase().includes(p.title.toLowerCase()) || 
        query.toLowerCase().includes(p.category.toLowerCase())
      ).slice(0, 2);

      const assistantMsg: AdviceMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.response || "Nos artisans Ebène & Eclat vous recommandent notre Huile Botanique Éclat et notre Sérum Moringa.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedProducts: matchedProducts.length > 0 ? matchedProducts : undefined,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const fallbackMsg: AdviceMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "Pour un éclat sublime au quotidien, nous vous conseillons d'associer notre African Botanical Glow Oil à notre Sérum au Moringa après votre nettoyage du visage.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedProducts: [PRODUCTS[0], PRODUCTS[1]],
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-2xl bg-[#fff8f5] rounded-3xl border border-[#e8d7cf] shadow-2xl overflow-hidden my-6 h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-6 bg-[#3b0900] text-white flex items-center justify-between border-b border-[#9a4025]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#9a4025] text-[#ffdbd1] flex items-center justify-center">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="font-serif-display font-bold text-lg text-[#ffdbd1]">
                Conseiller Botanique & Couture IA
              </h2>
              <p className="text-[10px] text-gray-300">
                Ebène & Eclat • Soins & Confection Sur-Mesure
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Chat Scroll Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-[#9a4025] text-white flex items-center justify-center shrink-0 mt-1">
                  <Bot size={16} />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#9a4025] text-white rounded-br-none'
                    : 'bg-white border border-[#e8d7cf] text-[#1e1b18] shadow-sm rounded-bl-none'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>

                {/* Suggested Product Cards inside chat */}
                {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-[#f5ece7] space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#9a4025]">
                      Produits Recommandés :
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {msg.suggestedProducts.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            onClose();
                            onSelectProduct(p);
                          }}
                          className="flex items-center gap-2 p-2 bg-[#f5ece7] rounded-xl hover:bg-[#ebd9ce] cursor-pointer transition border border-[#d8c2b5]"
                        >
                          <img src={p.image} alt={p.title} referrerPolicy="no-referrer" className="w-10 h-10 rounded-lg object-cover" />
                          <div className="overflow-hidden">
                            <p className="font-serif-display font-bold text-[11px] text-[#3b0900] truncate">{p.title}</p>
                            <p className="text-[10px] font-semibold text-[#9a4025]">${p.price}.00</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <span className="block text-[9px] text-right mt-1 opacity-60">
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-[#3b0900] text-white flex items-center justify-center shrink-0 mt-1">
                  <User size={16} />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#71544a] italic p-2 bg-white rounded-xl w-fit border border-[#e8d7cf]">
              <RefreshCw size={14} className="animate-spin text-[#9a4025]" />
              <span>Réflexion de notre expert botanique...</span>
            </div>
          )}

        </div>

        {/* Preset Prompt Suggestions */}
        <div className="px-4 py-2 bg-[#f5ece7] border-t border-[#e8d7cf] flex gap-2 overflow-x-auto hide-scrollbar">
          {presetQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="text-[10px] font-semibold text-[#3b0900] bg-white hover:bg-[#9a4025] hover:text-white px-3 py-1.5 rounded-full border border-[#d8c2b5] transition shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 bg-white border-t border-[#e8d7cf] flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Posez votre question sur nos soins ou notre sur-mesure..."
            className="flex-1 p-3 bg-[#f5ece7]/60 rounded-xl border border-[#e8d7cf] text-xs focus:ring-1 focus:ring-[#9a4025] text-[#1e1b18]"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-3 bg-[#9a4025] hover:bg-[#83341d] disabled:opacity-50 text-white rounded-xl transition shadow-sm shrink-0"
          >
            <Send size={18} />
          </button>
        </form>

      </div>
    </div>
  );
};
