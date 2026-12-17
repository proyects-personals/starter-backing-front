import type { Provider } from '@angular/core';
import { ACCOUNT_IOC } from './ioc-account';
import { CLIENT_IOC } from './ioc-client';
import { MOVEMENTS_IOC } from './ioc-movements';
import { REPORTS_IOC } from './ioc-reports';

/**
 * @description Contenedor IoC general de la aplicacion: agrega los contenedores de los cuatro modulos bancarios en un solo arreglo de providers.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const DATA_IOC: Provider[] = [
  ...CLIENT_IOC,
  ...ACCOUNT_IOC,
  ...MOVEMENTS_IOC,
  ...REPORTS_IOC,
];
