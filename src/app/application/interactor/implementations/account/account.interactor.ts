import { Injectable, inject } from '@angular/core';
import type { AccountInteractorContract } from '@application';
import {
  ChangeAccountStatusUsecase,
  CreateAccountUsecase,
  GetAccountByNumberUsecase,
  GetAccountsByClientUsecase,
  GetAccountsUsecase,
  UpdateAccountUsecase,
} from '@application';
import type { AccountModel, CreateAccountModel, PageModel, UpdateAccountModel } from '@domain';

/**
 * @description Interactor concreto de cuentas: orquesta los use cases del modulo y los expone a la presentacion.
 * @author Steveen Cues
 * @version 2.1.0
 */
@Injectable({ providedIn: 'root' })
export class AccountInteractor implements AccountInteractorContract {
  private readonly crearUseCase: CreateAccountUsecase = inject(CreateAccountUsecase);
  private readonly actualizarUseCase: UpdateAccountUsecase = inject(UpdateAccountUsecase);
  private readonly cambiarEstadoUseCase: ChangeAccountStatusUsecase = inject(
    ChangeAccountStatusUsecase,
  );
  private readonly porNumeroUseCase: GetAccountByNumberUsecase = inject(GetAccountByNumberUsecase);
  private readonly listarUseCase: GetAccountsUsecase = inject(GetAccountsUsecase);
  private readonly porClienteUseCase: GetAccountsByClientUsecase = inject(
    GetAccountsByClientUsecase,
  );

  /**
   * @description Crea una cuenta delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public crear(request: CreateAccountModel): Promise<AccountModel> {
    return this.crearUseCase.ejecutar(request);
  }

  /**
   * @description Actualiza una cuenta delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public actualizar(numeroCuenta: string, request: UpdateAccountModel): Promise<AccountModel> {
    return this.actualizarUseCase.ejecutar(numeroCuenta, request);
  }

  /**
   * @description Cambia el estado de una cuenta delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public cambiarEstado(numeroCuenta: string, estado: boolean): Promise<AccountModel> {
    return this.cambiarEstadoUseCase.ejecutar(numeroCuenta, estado);
  }

  /**
   * @description Obtiene una cuenta por numero delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public porNumero(numeroCuenta: string): Promise<AccountModel> {
    return this.porNumeroUseCase.ejecutar(numeroCuenta);
  }

  /**
   * @description Lista cuentas paginadas delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public listar(page: number, size: number): Promise<PageModel<AccountModel>> {
    return this.listarUseCase.ejecutar(page, size);
  }

  /**
   * @description Lista las cuentas de un cliente delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public porCliente(
    clienteId: number,
    page: number,
    size: number,
  ): Promise<PageModel<AccountModel>> {
    return this.porClienteUseCase.ejecutar(clienteId, page, size);
  }
}
