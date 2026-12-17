import { ClientAdapter } from '@infrastructure';
import {
  ClientAdapterContract,
  ClientInteractor,
  ClientInteractorContract,
  ClientRepository,
  ClientRepositoryContract,
} from '@application';
import type { Provider } from '@angular/core';

/**
 * @description IoC del modulo client: enlaza cada contrato abstracto con su implementacion concreta registrada en root.
 * @author Steveen Cues
 * @version 3.0.0
 */
export const CLIENT_IOC: Provider[] = [
  { provide: ClientInteractorContract, useExisting: ClientInteractor },
  { provide: ClientRepositoryContract, useExisting: ClientRepository },
  { provide: ClientAdapterContract, useExisting: ClientAdapter },
];
