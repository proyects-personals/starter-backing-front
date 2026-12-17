import type { Routes } from '@angular/router';
import { APP_ROUTES } from '@domain';

/**
 * Rutas raiz de la aplicacion: la raiz redirige directo al modulo banco (clientes) y
 * cada feature folder define sus propias rutas (banco.routes.ts, errors.routes.ts)
 * que aqui solo se cargan con loadChildren para lazy loading por feature.
 * @author Steveen Cues
 * @version 1.1.0
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: `/${APP_ROUTES.BANCO}/${APP_ROUTES.CLIENTES}`,
    pathMatch: 'full',
  },
  {
    path: APP_ROUTES.BANCO,
    loadChildren: () => import('./banco').then((m) => m.BANCO_ROUTES),
  },
  {
    path: 'errors',
    loadChildren: () => import('./errors').then((m) => m.ERRORS_ROUTES),
  },
  {
    path: '**',
    redirectTo: 'errors/404',
  },
];
