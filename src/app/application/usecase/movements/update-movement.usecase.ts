import { Injectable, inject } from '@angular/core';
import { MovementsRepositoryContract } from '@application';
import type { MovementModel, UpdateMovementModel } from '@domain';

/**
 * @description Caso de uso de edicion de movimiento: delega en el repositorio la edicion; el backend recalcula el saldo de la cuenta.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class UpdateMovementUsecase {
  private readonly repository: MovementsRepositoryContract = inject(MovementsRepositoryContract);

  /**
   * @description Ejecuta la edicion del movimiento y devuelve el movimiento actualizado.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(movimientoId: number, request: UpdateMovementModel): Promise<MovementModel> {
    return this.repository.editar(movimientoId, request);
  }
}
