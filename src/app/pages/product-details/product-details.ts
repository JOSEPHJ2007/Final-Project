import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);

  product = signal<any>(null);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    // Watch the product ID in the URL (example: /products/1)
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.loadProduct(id);
      } else {
        this.errorMessage.set('Product not found.');
        this.isLoading.set(false);
      }
    });
  }

  loadProduct(id: string): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.product.set(null);

    this.http.get('https://fakestoreapi.com/products/' + id).subscribe({
      next: (data) => {
        if (!data) {
          this.errorMessage.set('Product not found.');
        } else {
          this.product.set(data);
        }
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Could not load product details. Please try again later.');
        this.isLoading.set(false);
      },
    });
  }

  addToCart(productTitle: string): void {
    alert(productTitle + ' has been added to your cart!');
  }
}
