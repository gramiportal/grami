export type RefugeType = 'house' | 'apartment' | 'land' | 'farm';
export type RefugeStatus = 'sale' | 'rent';

export interface Refuge {
  id: string;
  title: string;
  location: string;
  price: number;
  area: number;
  bedrooms: number;
  suites: number;
  bathrooms: number;
  parking: number;
  type: RefugeType;
  status: RefugeStatus;
  isHot?: boolean;
  isNew?: boolean;
  furnished?: boolean;
  petFriendly?: boolean;
  vendor: {
    name: string;
    type: 'imobiliaria' | 'corretor';
    verified: boolean;
  };
  images: string[];
  description: string;
  features: string[];
}

// Alias for backward compatibility during transition
export type Property = Refuge;

export type AmbientationCategory = 'furniture' | 'appliances' | 'bed_bath' | 'decor' | 'security' | 'outdoor';

export interface AmbientationItem {
  id: string;
  name: string;
  category: AmbientationCategory;
  price: number;
  originalPrice?: number;
  installments?: number;
  description: string;
  dimensions?: string;
  material?: string;
  style?: 'nordic' | 'industrial' | 'minimalist' | 'rustic' | 'modern';
  vendor: {
    name: string;
    type: 'loja' | 'polo_moveleiro' | 'tecnico' | 'especialista';
    verified: boolean;
  };
  color?: string;
  warranty?: string;
  images: string[];
  specs?: Record<string, string>; // For technical items like security or appliances
}

// Alias for backward compatibility during transition
export type Furniture = AmbientationItem;

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'advertiser';
  avatar?: string;
}
