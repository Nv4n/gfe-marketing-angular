import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { environment } from '../environments/environment.development';

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideRouter(routes),
		providePrimeNG({
			license: environment.primeUiLicenseKey,
			theme: {
				preset: Aura,
				options: {
					darkModeSelector: '.my-app-dark',
					cssLayer: {
						name: 'primeng',
						order: 'theme, base, primeng',	
					},
				},
			},
		}),
	],
};
