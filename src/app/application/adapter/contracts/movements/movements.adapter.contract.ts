import type {
  CreateMovementEntity,
  MovementEntity,
  MovementListItemEntity,
  PageEntity,
  UpdateMovementEntity,
} from '@domain';

/**
 * @description Contrato abstracto del adapter de movimientos (CRUD completo). El repositorio depende de esta clase y no de su implementacion concreta.
 * @author Steveen Cues
 * @version 2.0.0
 */
export abstract class MovementsAdapterContract {
  /**
   * @description Registra un movimiento; la API valida el saldo disponible y aplica el signo al valor.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract registrar(request: CreateMovementEntity): Promise<MovementEntity>;

  /**
   * @description Edita un movimiento; la API recalcula el saldo disponible de la cuenta.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract editar(
    movimientoId: number,
    request: UpdateMovementEntity,
  ): Promise<MovementEntity>;

  /**
   * @description Elimina un movimiento y revierte su efecto sobre el saldo de la cuenta.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract eliminar(movimientoId: number): Promise<void>;

  /**
   * @description Obtiene un movimiento por su identificador.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract porId(movimientoId: number): Promise<MovementEntity>;

  /**
   * @description Obtiene el listado paginado de movimientos.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract listar(page: number, size: number): Promise<PageEntity<MovementEntity>>;

  /**
   * @description Obtiene el listado paginado de movimientos de una cuenta.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract porCuenta(
    numeroCuenta: string,
    page: number,
    size: number,
  ): Promise<PageEntity<MovementEntity>>;

  /**
   * @description Obtiene el listado de movimientos de un cliente en un rango de fechas opcional (caso de uso 5).
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract listarPorCliente(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementListItemEntity[]>;
}
