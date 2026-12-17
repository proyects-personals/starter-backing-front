import { Injectable, inject } from '@angular/core';
import { AccountRepositoryContract } from '@application';
import type { AccountModel } from '@domain';

/**
 * @description Caso de uso de consulta de cuenta por numero: delega en el repositorio la busqueda.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetAccountByNumberUsecase {
  private readonly repository: AccountRepositoryContract = inject(AccountRepositoryContract);

  /**
   * @description Ejecuta la consulta de la cuenta por su numero.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(numeroCuenta: string): Promise<AccountModel> {
    return this.repository.porNumero(numeroCuenta);
  }
}
