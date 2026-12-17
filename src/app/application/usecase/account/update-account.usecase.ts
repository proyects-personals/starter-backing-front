import { Injectable, inject } from '@angular/core';
import { AccountRepositoryContract } from '@application';
import type { AccountModel, UpdateAccountModel } from '@domain';

/**
 * @description Caso de uso de actualizacion de cuenta: delega en el repositorio la actualizacion de tipo y/o estado.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class UpdateAccountUsecase {
  private readonly repository: AccountRepositoryContract = inject(AccountRepositoryContract);

  /**
   * @description Ejecuta la actualizacion de la cuenta y devuelve la cuenta actualizada.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(numeroCuenta: string, request: UpdateAccountModel): Promise<AccountModel> {
    return this.repository.actualizar(numeroCuenta, request);
  }
}
