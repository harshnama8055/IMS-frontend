import {Component, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../core/product.service';
import { CreateProductRequest } from '../../models/create-product-request.model';
import { UpdateProductRequest } from '../../models/update-product-request.model';
import { Product } from '../../models/product.model';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ FormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'

})
export class ProductFormComponent implements OnInit {
  product: CreateProductRequest = { sku: '', name: '', price: 0, stockQuantity: 0 };
  editMode = false;
  id?: number;

  constructor(private route: ActivatedRoute, private ps: ProductService, protected router: Router) {}

  ngOnInit(): void {
    this.id = +this.route.snapshot.paramMap.get('id')!;
    if (this.id) {
      this.editMode = true;
      this.ps.get(this.id).subscribe((p: Product) => {
        this.product = {
          sku: p.sku,
          name: p.name,
          description: p.description,
          category: p.category,
          price: p.price,
          stockQuantity: p.stockQuantity
        };
      });
    }
  }

  submit() {
    if (this.editMode && this.id) {
      const upd: UpdateProductRequest = {
        name: this.product.name,
        description: this.product.description,
        category: this.product.category,
        price: this.product.price,
        stockQuantity: this.product.stockQuantity
      };
      this.ps.update(this.id, upd).subscribe(() => this.router.navigate(['/products']));
    } else {
      this.ps.create(this.product).subscribe(() => this.router.navigate(['/products']));
    }
  }
}
