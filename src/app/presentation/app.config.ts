import type { ApplicationConfig } from '@angular/core';
import { provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from '@/app/presentation/app.routes';
import { DATA_IOC } from '@infrastructure';

/**
 * @description Configuracion raiz de la aplicacion con los contenedores IoC de los cuatro modulos bancarios registrados como providers.
 * @author Steveen Cues
 * @version 2.3.0
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    ...DATA_IOC,
  ],
};
