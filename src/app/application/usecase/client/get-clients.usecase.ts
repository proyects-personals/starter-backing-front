import { Injectable, inject } from '@angular/core';
import { ClientRepositoryContract } from '@application';
import type { ClientModel, PageModel } from '@domain';

/**
 * @description Caso de uso de listado paginado de clientes: delega en el repositorio la consulta con filtro de solo activos.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetClientsUsecase {
  private readonly repository: ClientRepositoryContract = inject(ClientRepositoryContract);

  /**
   * @description Ejecuta la consulta del listado paginado de clientes.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(
    page: number,
    size: number,
    soloActivos: boolean,
  ): Promise<PageModel<ClientModel>> {
    return this.repository.listar(page, size, soloActivos);
  }
}
