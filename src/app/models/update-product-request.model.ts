export interface UpdateProductRequest {
  name: string;
  description?: string;
  category?: string;
  price: number;
  stockQuantity: number;
}
