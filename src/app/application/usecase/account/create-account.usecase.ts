import { Injectable, inject } from '@angular/core';
import { AccountRepositoryContract } from '@application';
import type { AccountModel, CreateAccountModel } from '@domain';

/**
 * @description Caso de uso de creacion de cuenta: delega en el repositorio la creacion y devuelve la cuenta persistida con el numero generado.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class CreateAccountUsecase {
  private readonly repository: AccountRepositoryContract = inject(AccountRepositoryContract);

  /**
   * @description Ejecuta la creacion de la cuenta y devuelve la cuenta persistida.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(request: CreateAccountModel): Promise<AccountModel> {
    return this.repository.crear(request);
  }
}
