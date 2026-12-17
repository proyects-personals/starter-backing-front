import { Injectable, inject } from '@angular/core';
import { ClientRepositoryContract } from '@application';
import type { ClientModel, CreateClientModel } from '@domain';

/**
 * @description Caso de uso de creacion de cliente: delega en el repositorio la creacion y devuelve el modelo persistido.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class CreateClientUsecase {
  private readonly repository: ClientRepositoryContract = inject(ClientRepositoryContract);

  /**
   * @description Ejecuta la creacion del cliente y devuelve el modelo persistido.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(request: CreateClientModel): Promise<ClientModel> {
    return this.repository.crear(request);
  }
}
