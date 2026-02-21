export type View = 'LANDING' | 'ONBOARDING' | 'HOME' | 'GALLERY' | 'STORE' | 'REWARDS' | 'PROFILE' | 'ADD_WIN' | 'MAGIC_LINK';

export interface Win {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'Technical' | 'Strategic' | 'Creative' | 'Wellness' | 'Other';
  feeling: 'Joyful' | 'Proud' | 'Calm';
  imageUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
}
