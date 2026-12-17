import { Injectable, inject } from '@angular/core';
import { AccountRepositoryContract } from '@application';
import type { AccountModel, PageModel } from '@domain';

/**
 * @description Caso de uso de listado paginado de cuentas: delega en el repositorio la consulta.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetAccountsUsecase {
  private readonly repository: AccountRepositoryContract = inject(AccountRepositoryContract);

  /**
   * @description Ejecuta la consulta del listado paginado de cuentas.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(page: number, size: number): Promise<PageModel<AccountModel>> {
    return this.repository.listar(page, size);
  }
}
