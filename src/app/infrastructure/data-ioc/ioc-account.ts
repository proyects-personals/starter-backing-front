import { AccountAdapter } from '@infrastructure';
import {
  AccountAdapterContract,
  AccountInteractor,
  AccountInteractorContract,
  AccountRepository,
  AccountRepositoryContract,
} from '@application';
import type { Provider } from '@angular/core';

/**
 * @description IoC del modulo account: enlaza cada contrato abstracto con su implementacion concreta registrada en root.
 * @author Steveen Cues
 * @version 3.0.0
 */
export const ACCOUNT_IOC: Provider[] = [
  { provide: AccountInteractorContract, useExisting: AccountInteractor },
  { provide: AccountRepositoryContract, useExisting: AccountRepository },
  { provide: AccountAdapterContract, useExisting: AccountAdapter },
];
