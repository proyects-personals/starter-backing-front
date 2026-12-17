import { Injectable } from '@angular/core';
import {
  API_ENDPOINTS,
  type CreateMovementEntity,
  type MovementEntity,
  type MovementListItemEntity,
  type PageEntity,
  type UpdateMovementEntity,
} from '@domain';
import type { MovementsAdapterContract } from '@application';
import {
  buildHttpUrl,
  buildPageParams,
  httpDelete,
  httpGet,
  httpPost,
  httpPut,
} from '@infrastructure/helpers/http.helper';

/**
 * @description Adapter concreto de movimientos: extiende el contrato abstracto y ejecuta las llamadas HTTP reales contra la API de Spring Boot. Solo manipula entidades de transporte, nunca modelos de negocio.
 * @author Steveen Cues
 * @version 2.1.0
 */
@Injectable({ providedIn: 'root' })
export class MovementsAdapter implements MovementsAdapterContract {
  /**
   * @description Registra un movimiento; la API valida el saldo disponible y aplica el signo al valor.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async registrar(request: CreateMovementEntity): Promise<MovementEntity> {
    return httpPost<MovementEntity>(buildHttpUrl(API_ENDPOINTS.MOVIMIENTOS), request);
  }

  /**
   * @description Edita un movimiento; la API recalcula el saldo disponible de la cuenta.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async editar(
    movimientoId: number,
    request: UpdateMovementEntity,
  ): Promise<MovementEntity> {
    return httpPut<MovementEntity>(
      buildHttpUrl(API_ENDPOINTS.MOVIMIENTOS, String(movimientoId)),
      request,
    );
  }

  /**
   * @description Elimina un movimiento y revierte su efecto sobre el saldo de la cuenta.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async eliminar(movimientoId: number): Promise<void> {
    await httpDelete(buildHttpUrl(API_ENDPOINTS.MOVIMIENTOS, String(movimientoId)));
  }

  /**
   * @description Obtiene un movimiento por su identificador.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async porId(movimientoId: number): Promise<MovementEntity> {
    return httpGet<MovementEntity>(buildHttpUrl(API_ENDPOINTS.MOVIMIENTOS, String(movimientoId)));
  }

  /**
   * @description Obtiene el listado paginado de movimientos.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async listar(page: number, size: number): Promise<PageEntity<MovementEntity>> {
    return httpGet<PageEntity<MovementEntity>>(
      buildHttpUrl(API_ENDPOINTS.MOVIMIENTOS, buildPageParams(page, size)),
    );
  }

  /**
   * @description Obtiene el listado paginado de movimientos de una cuenta.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async porCuenta(
    numeroCuenta: string,
    page: number,
    size: number,
  ): Promise<PageEntity<MovementEntity>> {
    return httpGet<PageEntity<MovementEntity>>(
      buildHttpUrl(API_ENDPOINTS.MOVIMIENTOS, 'cuenta', numeroCuenta, buildPageParams(page, size)),
    );
  }

  /**
   * @description Obtiene el listado de movimientos de un cliente en un rango de fechas opcional (caso de uso 5).
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async listarPorCliente(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementListItemEntity[]> {
    const filtros: Record<string, string> = {};
    if (fechaInicio) {
      filtros['fechaInicio'] = fechaInicio;
    }
    if (fechaFin) {
      filtros['fechaFin'] = fechaFin;
    }
    return httpGet<MovementListItemEntity[]>(
      buildHttpUrl(API_ENDPOINTS.MOVIMIENTOS, 'reportes', 'cliente', String(clienteId), filtros),
    );
  }
}
