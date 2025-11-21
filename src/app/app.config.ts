import {
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideFileRouter, requestContextInterceptor, withExtraRoutes } from '@analogjs/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideFileRouter(withExtraRoutes(routes)),
    provideHttpClient(
      withFetch(),
      withInterceptors([requestContextInterceptor])
    ),
  ],
};
