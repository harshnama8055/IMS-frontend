export interface CreateProductRequest {
  sku: string;
  name: string;
  description?: string;
  category?: string;
  price: number;
  stockQuantity: number;
}
