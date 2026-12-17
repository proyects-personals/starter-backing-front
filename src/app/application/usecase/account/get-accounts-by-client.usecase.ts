import { Injectable, inject } from '@angular/core';
import { AccountRepositoryContract } from '@application';
import type { AccountModel, PageModel } from '@domain';

/**
 * @description Caso de uso de listado paginado de cuentas de un cliente: delega en el repositorio la consulta.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetAccountsByClientUsecase {
  private readonly repository: AccountRepositoryContract = inject(AccountRepositoryContract);

  /**
   * @description Ejecuta la consulta de las cuentas de un cliente.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(clienteId: number, page: number, size: number): Promise<PageModel<AccountModel>> {
    return this.repository.porCliente(clienteId, page, size);
  }
}
