import { Injectable, inject } from '@angular/core';
import { AccountRepositoryContract } from '@application';
import type { AccountModel } from '@domain';

/**
 * @description Caso de uso de cambio de estado de cuenta: delega en el repositorio la activacion o desactivacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class ChangeAccountStatusUsecase {
  private readonly repository: AccountRepositoryContract = inject(AccountRepositoryContract);

  /**
   * @description Ejecuta el cambio de estado de la cuenta y devuelve la cuenta actualizada.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(numeroCuenta: string, estado: boolean): Promise<AccountModel> {
    return this.repository.cambiarEstado(numeroCuenta, estado);
  }
}
