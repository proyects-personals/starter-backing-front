import { Injectable, inject } from '@angular/core';
import type { MovementsInteractorContract } from '@application';
import {
  CreateMovementUsecase,
  DeleteMovementUsecase,
  GetMovementByIdUsecase,
  GetMovementsByAccountUsecase,
  GetMovementsByClientUsecase,
  GetMovementsUsecase,
  UpdateMovementUsecase,
} from '@application';
import type {
  CreateMovementModel,
  MovementListItemModel,
  MovementModel,
  PageModel,
  UpdateMovementModel,
} from '@domain';

/**
 * @description Interactor concreto de movimientos: orquesta los use cases del modulo y los expone a la presentacion.
 * @author Steveen Cues
 * @version 2.1.0
 */
@Injectable({ providedIn: 'root' })
export class MovementsInteractor implements MovementsInteractorContract {
  private readonly registrarUseCase: CreateMovementUsecase = inject(CreateMovementUsecase);
  private readonly editarUseCase: UpdateMovementUsecase = inject(UpdateMovementUsecase);
  private readonly eliminarUseCase: DeleteMovementUsecase = inject(DeleteMovementUsecase);
  private readonly porIdUseCase: GetMovementByIdUsecase = inject(GetMovementByIdUsecase);
  private readonly listarUseCase: GetMovementsUsecase = inject(GetMovementsUsecase);
  private readonly porCuentaUseCase: GetMovementsByAccountUsecase = inject(
    GetMovementsByAccountUsecase,
  );
  private readonly listarPorClienteUseCase: GetMovementsByClientUsecase = inject(
    GetMovementsByClientUsecase,
  );

  /**
   * @description Registra un movimiento delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public registrar(request: CreateMovementModel): Promise<MovementModel> {
    return this.registrarUseCase.ejecutar(request);
  }

  /**
   * @description Edita un movimiento delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public editar(movimientoId: number, request: UpdateMovementModel): Promise<MovementModel> {
    return this.editarUseCase.ejecutar(movimientoId, request);
  }

  /**
   * @description Elimina un movimiento delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public eliminar(movimientoId: number): Promise<void> {
    return this.eliminarUseCase.ejecutar(movimientoId);
  }

  /**
   * @description Obtiene un movimiento por id delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public porId(movimientoId: number): Promise<MovementModel> {
    return this.porIdUseCase.ejecutar(movimientoId);
  }

  /**
   * @description Lista movimientos paginados delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public listar(page: number, size: number): Promise<PageModel<MovementModel>> {
    return this.listarUseCase.ejecutar(page, size);
  }

  /**
   * @description Lista los movimientos de una cuenta delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public porCuenta(
    numeroCuenta: string,
    page: number,
    size: number,
  ): Promise<PageModel<MovementModel>> {
    return this.porCuentaUseCase.ejecutar(numeroCuenta, page, size);
  }

  /**
   * @description Lista los movimientos de un cliente por rango de fechas delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public listarPorCliente(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementListItemModel[]> {
    return this.listarPorClienteUseCase.ejecutar(clienteId, fechaInicio, fechaFin);
  }
}
