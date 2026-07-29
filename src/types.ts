export interface Product {
  id: string;
  title: string;
  subtitle?: string;
  category: 'Soins & Huiles' | 'Confection & Tissus' | 'Bijoux & Accessoires' | 'Sur-Mesure';
  price: number; // Prix en FCFA (ex: 18500)
  priceUsd?: number; // Prix équivalent en USD (ex: 30)
  rating: number;
  reviewsCount: number;
  badge?: 'New' | 'Eco-Friendly' | 'Limited Edition' | 'Artisanal';
  image: string;
  galleryImages: string[];
  volumeOptions?: string[]; // e.g. ['30ml', '50ml', '100ml']
  sizes?: string[]; // e.g. ['S', 'M', 'L', 'Sur-Mesure']
  description: string;
  rootsStory?: string;
  ingredients?: string[];
  ritualSteps?: string;
  isCustomTailoring?: boolean;
}

export interface CartItem {
  product: Product;
  selectedOption: string; // e.g. "30ml" or "M"
  quantity: number;
}

export interface AdviceMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedProducts?: Product[];
}

export interface CustomBespokeRequest {
  fullName: string;
  phoneWhatsApp: string;
  city: string;
  garmentType: string;
  fabricChoice: string;
  chestBust: string;
  waist: string;
  hips: string;
  height: string;
  notes: string;
}
