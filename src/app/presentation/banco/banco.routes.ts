import type { Routes } from '@angular/router';
import { APP_ROUTES } from '@domain';

/**
 * @description Rutas del modulo banco: layout con sidebar, paginas de listado y paginas de formulario (nuevo y editar) con lazy loading.
 * @author Steveen Cues
 * @version 2.0.0
 */
export const BANCO_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/banco-layout.component').then((m) => m.BancoLayoutComponent),
    children: [
      {
        path: APP_ROUTES.CLIENTES,
        loadComponent: () => import('./pages').then((m) => m.ClientesPageComponent),
      },
      {
        path: `${APP_ROUTES.CLIENTES}/${APP_ROUTES.NUEVO}`,
        loadComponent: () => import('./pages').then((m) => m.ClienteFormPageComponent),
      },
      {
        path: `${APP_ROUTES.CLIENTES}/:${APP_ROUTES.PARAM_ID}/${APP_ROUTES.EDITAR}`,
        loadComponent: () => import('./pages').then((m) => m.ClienteFormPageComponent),
      },
      {
        path: APP_ROUTES.CUENTAS,
        loadComponent: () => import('./pages').then((m) => m.CuentasPageComponent),
      },
      {
        path: `${APP_ROUTES.CUENTAS}/${APP_ROUTES.NUEVO}`,
        loadComponent: () => import('./pages').then((m) => m.CuentaFormPageComponent),
      },
      {
        path: APP_ROUTES.MOVIMIENTOS,
        loadComponent: () => import('./pages').then((m) => m.MovimientosPageComponent),
      },
      {
        path: `${APP_ROUTES.MOVIMIENTOS}/${APP_ROUTES.NUEVO}`,
        loadComponent: () => import('./pages').then((m) => m.MovimientoFormPageComponent),
      },
      {
        path: APP_ROUTES.REPORTES,
        loadComponent: () => import('./pages').then((m) => m.ReportesPageComponent),
      },
      { path: '', redirectTo: APP_ROUTES.CLIENTES, pathMatch: 'full' },
    ],
  },
];
