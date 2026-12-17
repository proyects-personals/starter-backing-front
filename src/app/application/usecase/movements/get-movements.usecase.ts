import { Injectable, inject } from '@angular/core';
import { MovementsRepositoryContract } from '@application';
import type { MovementModel, PageModel } from '@domain';

/**
 * @description Caso de uso de listado paginado de movimientos: delega en el repositorio la consulta.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetMovementsUsecase {
  private readonly repository: MovementsRepositoryContract = inject(MovementsRepositoryContract);

  /**
   * @description Ejecuta la consulta del listado paginado de movimientos.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(page: number, size: number): Promise<PageModel<MovementModel>> {
    return this.repository.listar(page, size);
  }
}
