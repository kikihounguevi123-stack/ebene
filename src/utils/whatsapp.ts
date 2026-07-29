import { CartItem, Product, CustomBespokeRequest } from '../types';

export const WHATSAPP_PHONE_NUMBER = '22900000000'; // Default phone number format for Ebène & Eclat (Benin)

export function getProductWhatsAppLink(product: Product, selectedOption?: string, phone: string = WHATSAPP_PHONE_NUMBER): string {
  const optionText = selectedOption ? ` (Option: ${selectedOption})` : '';
  const message = `Bonjour Ebène & Eclat ✨,\n\nJe souhaite commander le produit suivant :\n- *${product.title}*${optionText}\n- *Prix* : $${product.price}.00\n\nMerci de me confirmer la disponibilité et les modalités de livraison !`;
  
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getCartWhatsAppLink(cartItems: CartItem[], totalAmount: number, phone: string = WHATSAPP_PHONE_NUMBER): string {
  if (cartItems.length === 0) {
    return `https://wa.me/${phone}?text=${encodeURIComponent('Bonjour Ebène & Eclat ✨, je souhaite avoir des informations sur votre catalogue.')}`;
  }

  let itemsSummary = cartItems
    .map((item, idx) => `${idx + 1}. *${item.product.title}* (${item.selectedOption}) x${item.quantity} - $${item.product.price * item.quantity}.00`)
    .join('\n');

  const message = `Bonjour Ebène & Eclat ✨,\n\nJe souhaite valider mon panier de commande :\n\n${itemsSummary}\n\n*Total de la commande* : $${totalAmount.toFixed(2)}\n\nMerci de me guider pour le paiement et l'expédition !`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getBespokeWhatsAppLink(request: CustomBespokeRequest, phone: string = WHATSAPP_PHONE_NUMBER): string {
  const message = `Bonjour Ebène & Eclat (Atelier Abomey-Calavi) ✂️,\n\nJe souhaite prendre rendez-vous pour une *Confection Sur-Mesure* :\n\n- *Nom* : ${request.fullName}\n- *Ville* : ${request.city}\n- *Type de vêtement* : ${request.garmentType}\n- *Tissu souhaité* : ${request.fabricChoice}\n\n*Mesures approximatives :*\n- Tour de poitrine : ${request.chestBust || 'À prendre sur place'}\n- Tour de taille : ${request.waist || 'À prendre sur place'}\n- Tour de hanches : ${request.hips || 'À prendre sur place'}\n- Stature : ${request.height || 'N/A'}\n\n*Notes/Préférences* : ${request.notes || 'Aucune'}\n\nMerci de me contacter pour convenir de la date d'essayage !`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
