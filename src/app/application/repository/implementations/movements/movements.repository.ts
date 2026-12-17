import { Injectable, inject } from '@angular/core';
import type { MovementsRepositoryContract } from '@application';
import { MovementsAdapterContract, MovementsMapper } from '@application';
import type {
  CreateMovementModel,
  MovementListItemModel,
  MovementModel,
  PageModel,
  UpdateMovementModel,
} from '@domain';

/**
 * @description Repositorio concreto de movimientos: orquesta el adapter (entidades) y el mapper (entidad a modelo).
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class MovementsRepository implements MovementsRepositoryContract {
  private readonly adapter: MovementsAdapterContract = inject(MovementsAdapterContract);
  private readonly mapper: MovementsMapper = inject(MovementsMapper);

  /**
   * @description Registra un movimiento: mapea el modelo a entidad, delega en el adapter y mapea la respuesta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async registrar(request: CreateMovementModel): Promise<MovementModel> {
    const entidad = await this.adapter.registrar(this.mapper.creacionAEntidad(request));
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Edita un movimiento: mapea, delega en el adapter y mapea la respuesta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async editar(movimientoId: number, request: UpdateMovementModel): Promise<MovementModel> {
    const entidad = await this.adapter.editar(
      movimientoId,
      this.mapper.actualizacionAEntidad(request),
    );
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Elimina un movimiento y revierte su efecto sobre el saldo de la cuenta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async eliminar(movimientoId: number): Promise<void> {
    await this.adapter.eliminar(movimientoId);
  }

  /**
   * @description Obtiene un movimiento por id y lo mapea a modelo de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async porId(movimientoId: number): Promise<MovementModel> {
    const entidad = await this.adapter.porId(movimientoId);
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Lista movimientos paginados y mapea la pagina a modelos de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async listar(page: number, size: number): Promise<PageModel<MovementModel>> {
    const pagina = await this.adapter.listar(page, size);
    return this.mapper.paginaAModel(pagina);
  }

  /**
   * @description Lista los movimientos de una cuenta y mapea la pagina a modelos de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async porCuenta(
    numeroCuenta: string,
    page: number,
    size: number,
  ): Promise<PageModel<MovementModel>> {
    const pagina = await this.adapter.porCuenta(numeroCuenta, page, size);
    return this.mapper.paginaAModel(pagina);
  }

  /**
   * @description Lista los movimientos de un cliente por rango de fechas y mapea las filas a modelos de negocio.
   * @author Steveen Cues
   * @version 1.1.0
   */
  public async listarPorCliente(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementListItemModel[]> {
    const filas = await this.adapter.listarPorCliente(clienteId, fechaInicio, fechaFin);
    return filas.map((fila) => this.mapper.filaAModel(fila));
  }
}
