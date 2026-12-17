import { Injectable, inject } from '@angular/core';
import type { ClientRepositoryContract } from '@application';
import { ClientAdapterContract, ClientMapper } from '@application';
import type { ClientModel, CreateClientModel, PageModel, UpdateClientModel } from '@domain';

/**
 * @description Repositorio concreto de clientes: orquesta el adapter (entidades) y el mapper (entidad a modelo).
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class ClientRepository implements ClientRepositoryContract {
  private readonly adapter: ClientAdapterContract = inject(ClientAdapterContract);
  private readonly mapper: ClientMapper = inject(ClientMapper);

  /**
   * @description Crea un cliente: mapea el modelo a entidad, delega en el adapter y mapea la respuesta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async crear(request: CreateClientModel): Promise<ClientModel> {
    const entidad = await this.adapter.crear(this.mapper.creacionAEntidad(request));
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Actualiza un cliente: mapea, delega en el adapter y mapea la respuesta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async actualizar(clienteId: number, request: UpdateClientModel): Promise<ClientModel> {
    const entidad = await this.adapter.actualizar(
      clienteId,
      this.mapper.actualizacionAEntidad(request),
    );
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Cambia el estado de un cliente y devuelve el modelo actualizado.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async cambiarEstado(clienteId: number, estado: boolean): Promise<ClientModel> {
    const entidad = await this.adapter.cambiarEstado(clienteId, { estado });
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Obtiene un cliente por id y lo mapea a modelo de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async porId(clienteId: number): Promise<ClientModel> {
    const entidad = await this.adapter.porId(clienteId);
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Lista clientes paginados y mapea la pagina a modelos de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async listar(
    page: number,
    size: number,
    soloActivos: boolean,
  ): Promise<PageModel<ClientModel>> {
    const pagina = await this.adapter.listar(page, size, soloActivos);
    return this.mapper.paginaAModel(pagina);
  }
}
