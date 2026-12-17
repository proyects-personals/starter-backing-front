import { Injectable, inject } from '@angular/core';
import type { ClientInteractorContract } from '@application';
import {
  ChangeClientStatusUsecase,
  CreateClientUsecase,
  GetClientByIdUsecase,
  GetClientsUsecase,
  UpdateClientUsecase,
} from '@application';
import type { ClientModel, CreateClientModel, PageModel, UpdateClientModel } from '@domain';

/**
 * @description Interactor concreto de clientes: orquesta los use cases del modulo y los expone a la presentacion.
 * @author Steveen Cues
 * @version 2.1.0
 */
@Injectable({ providedIn: 'root' })
export class ClientInteractor implements ClientInteractorContract {
  private readonly crearUseCase: CreateClientUsecase = inject(CreateClientUsecase);
  private readonly actualizarUseCase: UpdateClientUsecase = inject(UpdateClientUsecase);
  private readonly cambiarEstadoUseCase: ChangeClientStatusUsecase =
    inject(ChangeClientStatusUsecase);
  private readonly porIdUseCase: GetClientByIdUsecase = inject(GetClientByIdUsecase);
  private readonly listarUseCase: GetClientsUsecase = inject(GetClientsUsecase);

  /**
   * @description Crea un cliente delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public crear(request: CreateClientModel): Promise<ClientModel> {
    return this.crearUseCase.ejecutar(request);
  }

  /**
   * @description Actualiza un cliente delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public actualizar(clienteId: number, request: UpdateClientModel): Promise<ClientModel> {
    return this.actualizarUseCase.ejecutar(clienteId, request);
  }

  /**
   * @description Cambia el estado de un cliente delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public cambiarEstado(clienteId: number, estado: boolean): Promise<ClientModel> {
    return this.cambiarEstadoUseCase.ejecutar(clienteId, estado);
  }

  /**
   * @description Obtiene un cliente por id delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public porId(clienteId: number): Promise<ClientModel> {
    return this.porIdUseCase.ejecutar(clienteId);
  }

  /**
   * @description Lista clientes paginados delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public listar(page: number, size: number, soloActivos: boolean): Promise<PageModel<ClientModel>> {
    return this.listarUseCase.ejecutar(page, size, soloActivos);
  }
}
