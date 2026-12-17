import { Injectable, inject } from '@angular/core';
import { MovementsRepositoryContract } from '@application';
import type { MovementModel, PageModel } from '@domain';

/**
 * @description Caso de uso de listado paginado de movimientos de una cuenta: delega en el repositorio la consulta.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetMovementsByAccountUsecase {
  private readonly repository: MovementsRepositoryContract = inject(MovementsRepositoryContract);

  /**
   * @description Ejecuta la consulta de los movimientos de una cuenta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(
    numeroCuenta: string,
    page: number,
    size: number,
  ): Promise<PageModel<MovementModel>> {
    return this.repository.porCuenta(numeroCuenta, page, size);
  }
}
