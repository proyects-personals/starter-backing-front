import { Injectable, inject } from '@angular/core';
import { MovementsRepositoryContract } from '@application';
import type { MovementListItemModel } from '@domain';

/**
 * @description Caso de uso del listado de movimientos por cliente y fechas (caso de uso 5): delega en el repositorio la consulta.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetMovementsByClientUsecase {
  private readonly repository: MovementsRepositoryContract = inject(MovementsRepositoryContract);

  /**
   * @description Ejecuta la consulta de los movimientos de un cliente en un rango de fechas opcional.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementListItemModel[]> {
    return this.repository.listarPorCliente(clienteId, fechaInicio, fechaFin);
  }
}
