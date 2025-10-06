export interface Property {
  id: string;
  title: string;
  description: string;
  propertyType: 'apartment' | 'house' | 'villa' | 'pg' | 'office' | 'shop';
  listingType: 'rent' | 'buy' | 'commercial';
  price: number;
  deposit?: number;
  city: string;
  locality: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  areaSqft: number;
  furnishing: 'unfurnished' | 'semi-furnished' | 'fully-furnished';
  availableFrom: string;
  amenities: string[];
  images: string[];
  ownerName: string;
  ownerPhone: string;
  isActive: boolean;
  viewsCount: number;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone: string;
}

export interface SearchFilters {
  city: string;
  listingType: 'rent' | 'buy' | 'commercial';
  propertyType?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  furnishing?: string;
  locality?: string;
}
