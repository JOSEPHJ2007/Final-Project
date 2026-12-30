import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Needed for page navigation (Home, Products, Product Details, About, Contact)
    provideRouter(routes),
    // Needed to fetch products from fakestoreapi.com
    provideHttpClient(),
  ],
};
