import { Injectable, inject } from '@angular/core';
import { MovementsRepositoryContract } from '@application';
import type { MovementModel } from '@domain';

/**
 * @description Caso de uso de consulta de movimiento por id: delega en el repositorio la busqueda.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetMovementByIdUsecase {
  private readonly repository: MovementsRepositoryContract = inject(MovementsRepositoryContract);

  /**
   * @description Ejecuta la consulta del movimiento por su identificador.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(movimientoId: number): Promise<MovementModel> {
    return this.repository.porId(movimientoId);
  }
}
