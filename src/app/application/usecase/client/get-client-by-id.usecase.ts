import { Injectable, inject } from '@angular/core';
import { ClientRepositoryContract } from '@application';
import type { ClientModel } from '@domain';

/**
 * @description Caso de uso de consulta de cliente por id: delega en el repositorio la busqueda y devuelve el modelo.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetClientByIdUsecase {
  private readonly repository: ClientRepositoryContract = inject(ClientRepositoryContract);

  /**
   * @description Ejecuta la consulta del cliente por su identificador.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(clienteId: number): Promise<ClientModel> {
    return this.repository.porId(clienteId);
  }
}
