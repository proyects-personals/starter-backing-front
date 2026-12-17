import type {
  CreateMovementModel,
  MovementListItemModel,
  MovementModel,
  PageModel,
  UpdateMovementModel,
} from '@domain';

/**
 * @description Contrato abstracto del repositorio de movimientos (CRUD completo) en terminos de modelos de negocio. El use case depende de esta clase y no de su implementacion concreta.
 * @author Steveen Cues
 * @version 1.0.0
 */
export abstract class MovementsRepositoryContract {
  /**
   * @description Registra un movimiento; el backend valida el saldo disponible y aplica el signo al valor.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract registrar(request: CreateMovementModel): Promise<MovementModel>;

  /**
   * @description Edita un movimiento; el backend recalcula el saldo disponible de la cuenta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract editar(
    movimientoId: number,
    request: UpdateMovementModel,
  ): Promise<MovementModel>;

  /**
   * @description Elimina un movimiento y revierte su efecto sobre el saldo de la cuenta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract eliminar(movimientoId: number): Promise<void>;

  /**
   * @description Obtiene un movimiento por su identificador.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract porId(movimientoId: number): Promise<MovementModel>;

  /**
   * @description Obtiene el listado paginado de movimientos.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract listar(page: number, size: number): Promise<PageModel<MovementModel>>;

  /**
   * @description Obtiene el listado paginado de movimientos de una cuenta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract porCuenta(
    numeroCuenta: string,
    page: number,
    size: number,
  ): Promise<PageModel<MovementModel>>;

  /**
   * @description Obtiene el listado de movimientos de un cliente en un rango de fechas opcional (caso de uso 5).
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract listarPorCliente(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementListItemModel[]>;
}
