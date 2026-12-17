import { Injectable, inject } from '@angular/core';
import { MovementsRepositoryContract } from '@application';
import type { CreateMovementModel, MovementModel } from '@domain';

/**
 * @description Caso de uso de registro de movimiento: delega en el repositorio el registro; el backend valida el saldo y aplica el signo.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class CreateMovementUsecase {
  private readonly repository: MovementsRepositoryContract = inject(MovementsRepositoryContract);

  /**
   * @description Ejecuta el registro del movimiento y devuelve el movimiento persistido.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(request: CreateMovementModel): Promise<MovementModel> {
    return this.repository.registrar(request);
  }
}
