import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../core/product.service';
import { HttpEventType } from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'

})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  selectedFile?: File;
  uploadProgress = 0;
  imageUrlInput = '';

  constructor(private route: ActivatedRoute, private ps: ProductService) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.load(id);
  }

  load(id: number) {
    this.ps.get(id).subscribe(p => (this.product = p));
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadFile() {
    if (!this.product || !this.selectedFile) return;
    this.ps.uploadImage(this.product.id!, this.selectedFile).subscribe(event => {
      if (event.type === HttpEventType.UploadProgress && event.total) {
        this.uploadProgress = Math.round((100 * event.loaded) / event.total);
      } else if (event.type === HttpEventType.Response) {
        // backend returns updated product dto
        this.product = event.body;
        this.uploadProgress = 0;
      }
    }, err => {
      console.error(err);
      this.uploadProgress = 0;
    });
  }

  updateImageUrl() {
    if (!this.product) return;
    this.ps.updateImageUrl(this.product.id!, this.imageUrlInput).subscribe(res => {
      // res is ProductImageDto: update local product
      if (this.product) this.product.imageUrl = res.imageUrl;
      this.imageUrlInput = '';
    });
  }
}
