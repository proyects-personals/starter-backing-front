import { ReportsAdapter } from '@infrastructure';
import {
  ReportsAdapterContract,
  ReportsInteractor,
  ReportsInteractorContract,
  ReportsRepository,
  ReportsRepositoryContract,
} from '@application';
import type { Provider } from '@angular/core';

/**
 * @description IoC del modulo reports: enlaza cada contrato abstracto con su implementacion concreta registrada en root.
 * @author Steveen Cues
 * @version 3.0.0
 */
export const REPORTS_IOC: Provider[] = [
  { provide: ReportsInteractorContract, useExisting: ReportsInteractor },
  { provide: ReportsRepositoryContract, useExisting: ReportsRepository },
  { provide: ReportsAdapterContract, useExisting: ReportsAdapter },
];
