import { Injectable, inject } from '@angular/core';
import { ClientRepositoryContract } from '@application';
import type { ClientModel, UpdateClientModel } from '@domain';

/**
 * @description Caso de uso de actualizacion de cliente: delega en el repositorio la actualizacion y devuelve el modelo actualizado.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class UpdateClientUsecase {
  private readonly repository: ClientRepositoryContract = inject(ClientRepositoryContract);

  /**
   * @description Ejecuta la actualizacion del cliente y devuelve el modelo actualizado.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(clienteId: number, request: UpdateClientModel): Promise<ClientModel> {
    return this.repository.actualizar(clienteId, request);
  }
}
