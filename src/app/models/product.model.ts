export interface Product {
  id?: number;
  sku: string;
  name: string;
  description?: string;
  category?: string;
  price: number;
  stockQuantity: number;
  imageUrl?: string | null;
  createdAt?: string;
  updatedAt?: string;
}
