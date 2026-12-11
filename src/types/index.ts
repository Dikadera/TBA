export type BrandId = 'beauty-atelier' | 'strands-n-style';

export interface Category {
  id: string;
  brandId: BrandId;
  name: string;
  description?: string;
  order: number;
}

export interface SubServiceItem {
  name: string;
  lengthOptions?: { length: string; price: string }[];
}

export interface ServiceItem {
  id: string;
  brandId: BrandId;
  categoryId: string;
  name: string;
  description: string;
  priceRange?: string;
  duration?: string;
  bookingUrl?: string;
  images?: string[];
  lengthOptions?: { length: string; price: string }[];
  subServices?: SubServiceItem[];
}

export interface GalleryItem {
  id: string;
  brandId: BrandId;
  title: string;
  category?: string;
  imageUrl: string;
  caption?: string;
  createdAt: number;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  service?: string;
  createdAt: number;
}

export interface BookingItem {
  id: string;
  brandId: BrandId;
  serviceName: string;
  date: string;
  timeSlot: string;
  clientName: string;
  clientPhone: string;
  notes?: string;
  receiptUrl?: string;
  createdAt: number;
}

