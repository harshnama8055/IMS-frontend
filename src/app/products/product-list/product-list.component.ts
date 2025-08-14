import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../core/product.service';
import { Router } from '@angular/router';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products$!: Observable<Product[]>;
  q = '';

  // store selected file for each product
  selectedFiles: { [key: number]: File } = {};

  constructor(
    private ps: ProductService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.products$ = this.ps.list(this.q, 0, 100);
  }

  addNew() {
    this.router.navigate(['products/new']);
  }

  edit(id: number | undefined) {
    if (id != null) this.router.navigate(['/products', id, 'edit']);
  }

  view(id: number | undefined) {
    if (id != null) this.router.navigate(['/products', id]);
  }

  delete(id: number | undefined) {
    if (!id) return;
    if (!confirm('Delete product?')) return;
    this.ps.delete(id).subscribe({
      next: () => this.load(),
      error: err => console.error('Delete failed', err)
    });
  }

  onFileSelected(event: any, productId: number) {
    this.selectedFiles[productId] = event.target.files[0];
  }

  uploadImage(productId: number) {
    if (!this.selectedFiles[productId]) {
      alert('Please select a file first!');
      return;
    }

    const formData = new FormData();
    formData.append('file', this.selectedFiles[productId]);

    this.http.post(`/api/products/${productId}/image`, formData).subscribe({
      next: () => {
        alert('Image uploaded successfully!');
        this.load();
      },
      error: (err) => {
        console.error(err);
        alert('Error uploading image!');
      }
    });
  }
}
