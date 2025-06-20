// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router'; // Ensure this is imported

import { routes } from './app.routes'; // Ensure your routes are imported

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes) // Ensure this line is present
  ]
};