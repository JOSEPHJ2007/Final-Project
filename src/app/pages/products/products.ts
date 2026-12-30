import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private http = inject(HttpClient);

  // Signals store API data so Angular updates the page automatically
  products = signal<any[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    // Load all products from FakeStoreAPI
    this.http.get<any[]>('https://fakestoreapi.com/products').subscribe({
      next: (data) => {
        this.products.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Could not load products from the API. Please try again later.');
        this.isLoading.set(false);
      },
    });
  }

  addToCart(productTitle: string): void {
    alert(productTitle + ' has been added to your cart!');
  }
}
