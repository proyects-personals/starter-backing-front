import { Injectable } from '@angular/core';
import {
  API_ENDPOINTS,
  type ChangeStatusEntity,
  type ClientEntity,
  type CreateClientEntity,
  type PageEntity,
  type UpdateClientEntity,
} from '@domain';
import type { ClientAdapterContract } from '@application';
import {
  buildHttpUrl,
  buildPageParams,
  httpGet,
  httpPatch,
  httpPost,
  httpPut,
} from '@infrastructure/helpers/http.helper';

/**
 * @description Adapter concreto de clientes: extiende el contrato abstracto y ejecuta las llamadas HTTP reales contra la API de Spring Boot. Solo manipula entidades de transporte, nunca modelos de negocio.
 * @author Steveen Cues
 * @version 2.1.0
 */
@Injectable({ providedIn: 'root' })
export class ClientAdapter implements ClientAdapterContract {
  /**
   * @description Crea un cliente y devuelve la entidad persistida por la API.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async crear(request: CreateClientEntity): Promise<ClientEntity> {
    return httpPost<ClientEntity>(buildHttpUrl(API_ENDPOINTS.CLIENTES), request);
  }

  /**
   * @description Actualiza los datos de un cliente existente y devuelve la entidad actualizada.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async actualizar(clienteId: number, request: UpdateClientEntity): Promise<ClientEntity> {
    return httpPut<ClientEntity>(buildHttpUrl(API_ENDPOINTS.CLIENTES, String(clienteId)), request);
  }

  /**
   * @description Activa o desactiva un cliente (eliminacion logica) y devuelve la entidad actualizada.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async cambiarEstado(
    clienteId: number,
    request: ChangeStatusEntity,
  ): Promise<ClientEntity> {
    return httpPatch<ClientEntity>(
      buildHttpUrl(API_ENDPOINTS.CLIENTES, String(clienteId), 'estado'),
      request,
    );
  }

  /**
   * @description Obtiene un cliente por su identificador.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async porId(clienteId: number): Promise<ClientEntity> {
    return httpGet<ClientEntity>(buildHttpUrl(API_ENDPOINTS.CLIENTES, String(clienteId)));
  }

  /**
   * @description Obtiene el listado paginado de clientes con filtro de solo activos.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async listar(
    page: number,
    size: number,
    soloActivos: boolean,
  ): Promise<PageEntity<ClientEntity>> {
    return httpGet<PageEntity<ClientEntity>>(
      buildHttpUrl(API_ENDPOINTS.CLIENTES, buildPageParams(page, size, { soloActivos })),
    );
  }
}
