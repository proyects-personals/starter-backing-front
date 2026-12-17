import { Injectable } from '@angular/core';
import {
  API_ENDPOINTS,
  type AccountEntity,
  type ChangeStatusEntity,
  type CreateAccountEntity,
  type PageEntity,
  type UpdateAccountEntity,
} from '@domain';
import type { AccountAdapterContract } from '@application';
import {
  buildHttpUrl,
  buildPageParams,
  httpGet,
  httpPatch,
  httpPost,
  httpPut,
} from '@infrastructure/helpers/http.helper';

/**
 * @description Adapter concreto de cuentas: extiende el contrato abstracto y ejecuta las llamadas HTTP reales contra la API de Spring Boot. Solo manipula entidades de transporte, nunca modelos de negocio.
 * @author Steveen Cues
 * @version 2.1.0
 */
@Injectable({ providedIn: 'root' })
export class AccountAdapter implements AccountAdapterContract {
  /**
   * @description Crea una cuenta bancaria y devuelve la cuenta persistida con el numero generado por la API.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async crear(request: CreateAccountEntity): Promise<AccountEntity> {
    return httpPost<AccountEntity>(buildHttpUrl(API_ENDPOINTS.CUENTAS), request);
  }

  /**
   * @description Actualiza el tipo y/o estado de una cuenta existente y devuelve la cuenta actualizada.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async actualizar(
    numeroCuenta: string,
    request: UpdateAccountEntity,
  ): Promise<AccountEntity> {
    return httpPut<AccountEntity>(buildHttpUrl(API_ENDPOINTS.CUENTAS, numeroCuenta), request);
  }

  /**
   * @description Activa o desactiva una cuenta (eliminacion logica) y devuelve la cuenta actualizada.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async cambiarEstado(
    numeroCuenta: string,
    request: ChangeStatusEntity,
  ): Promise<AccountEntity> {
    return httpPatch<AccountEntity>(
      buildHttpUrl(API_ENDPOINTS.CUENTAS, numeroCuenta, 'estado'),
      request,
    );
  }

  /**
   * @description Obtiene una cuenta por su numero.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async porNumero(numeroCuenta: string): Promise<AccountEntity> {
    return httpGet<AccountEntity>(buildHttpUrl(API_ENDPOINTS.CUENTAS, numeroCuenta));
  }

  /**
   * @description Obtiene el listado paginado de cuentas.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async listar(page: number, size: number): Promise<PageEntity<AccountEntity>> {
    return httpGet<PageEntity<AccountEntity>>(
      buildHttpUrl(API_ENDPOINTS.CUENTAS, buildPageParams(page, size)),
    );
  }

  /**
   * @description Obtiene el listado paginado de cuentas de un cliente.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async porCliente(
    clienteId: number,
    page: number,
    size: number,
  ): Promise<PageEntity<AccountEntity>> {
    return httpGet<PageEntity<AccountEntity>>(
      buildHttpUrl(
        API_ENDPOINTS.CUENTAS,
        'cliente',
        String(clienteId),
        buildPageParams(page, size),
      ),
    );
  }
}
