import { Injectable, inject } from '@angular/core';
import { MovementsRepositoryContract } from '@application';

/**
 * @description Caso de uso de eliminacion de movimiento: delega en el repositorio la eliminacion y la reversion del saldo.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class DeleteMovementUsecase {
  private readonly repository: MovementsRepositoryContract = inject(MovementsRepositoryContract);

  /**
   * @description Ejecuta la eliminacion del movimiento.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async ejecutar(movimientoId: number): Promise<void> {
    await this.repository.eliminar(movimientoId);
  }
}
