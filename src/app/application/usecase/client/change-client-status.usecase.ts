import { Injectable, inject } from '@angular/core';
import { ClientRepositoryContract } from '@application';
import type { ClientModel } from '@domain';

/**
 * @description Caso de uso de cambio de estado de cliente: delega en el repositorio la activacion o desactivacion y devuelve el modelo actualizado.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class ChangeClientStatusUsecase {
  private readonly repository: ClientRepositoryContract = inject(ClientRepositoryContract);

  /**
   * @description Ejecuta el cambio de estado del cliente y devuelve el modelo actualizado.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(clienteId: number, estado: boolean): Promise<ClientModel> {
    return this.repository.cambiarEstado(clienteId, estado);
  }
}
