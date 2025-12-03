export interface Service {
  id: number;
  title: string;
  shortDescription: string;
  description: string;
  status: string;
  price: number;
  imageUrl?: string;
}

export interface ServiceFilter {
  query?: string;
  minPrice?: number;
  maxPrice?: number;
  startDate?: string;
  endDate?: string;
}
