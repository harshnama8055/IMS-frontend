import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpRequest } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Product } from '../models/product.model';
import { CreateProductRequest } from '../models/create-product-request.model';
import { UpdateProductRequest } from '../models/update-product-request.model';
import { ProductImageDto } from '../models/product-image-dto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private base = '/api/products';

  constructor(private http: HttpClient) {}

  // अब यह हमेशा Product[] लौटाता है — चाहे backend Page दे या array
  list(q?: string, page = 0, size = 20): Observable<Product[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    if (q) params = params.set('q', q);

    return this.http.get<any>(this.base, { params }).pipe(
      map(res => {
        // अगर server सीधे array भेजे
        if (Array.isArray(res)) return res as Product[];
        // अगर server Page object भेजे
        if (res && Array.isArray(res.content)) return res.content as Product[];
        // fallback: empty array
        return [];
      }),
      catchError(err => {
        console.error('Failed to load products', err);
        // UI को खाली array दे दो ताकि *ngFor crash न करे
        return of([]);
      })
    );
  }

  get(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.base}/${id}`);
  }

  create(payload: CreateProductRequest): Observable<Product> {
    return this.http.post<Product>(this.base, payload);
  }

  update(id: number, payload: UpdateProductRequest): Observable<Product> {
    return this.http.put<Product>(`${this.base}/${id}`, payload);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.base}/${id}`);
  }

  uploadImage(id: number, file: File): Observable<any> {
    const form = new FormData();
    form.append('file', file, file.name);
    const req = new HttpRequest('POST', `${this.base}/${id}/image`, form, { reportProgress: true });
    return this.http.request(req);
  }

  updateImageUrl(id: number, imageUrl: string) {
    return this.http.put<ProductImageDto>(`${this.base}/${id}/image-url`, { imageUrl });
  }
}
