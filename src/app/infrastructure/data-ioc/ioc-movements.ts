import { MovementsAdapter } from '@infrastructure';
import {
  MovementsAdapterContract,
  MovementsInteractor,
  MovementsInteractorContract,
  MovementsRepository,
  MovementsRepositoryContract,
} from '@application';
import type { Provider } from '@angular/core';

/**
 * @description IoC del modulo movements: enlaza cada contrato abstracto con su implementacion concreta registrada en root.
 * @author Steveen Cues
 * @version 3.0.0
 */
export const MOVEMENTS_IOC: Provider[] = [
  { provide: MovementsInteractorContract, useExisting: MovementsInteractor },
  { provide: MovementsRepositoryContract, useExisting: MovementsRepository },
  { provide: MovementsAdapterContract, useExisting: MovementsAdapter },
];
