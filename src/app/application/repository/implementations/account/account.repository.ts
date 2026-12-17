import { Injectable, inject } from '@angular/core';
import type { AccountRepositoryContract } from '@application';
import { AccountAdapterContract, AccountMapper } from '@application';
import type { AccountModel, CreateAccountModel, PageModel, UpdateAccountModel } from '@domain';

/**
 * @description Repositorio concreto de cuentas: orquesta el adapter (entidades) y el mapper (entidad a modelo).
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class AccountRepository implements AccountRepositoryContract {
  private readonly adapter: AccountAdapterContract = inject(AccountAdapterContract);
  private readonly mapper: AccountMapper = inject(AccountMapper);

  /**
   * @description Crea una cuenta: mapea el modelo a entidad, delega en el adapter y mapea la respuesta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async crear(request: CreateAccountModel): Promise<AccountModel> {
    const entidad = await this.adapter.crear(this.mapper.creacionAEntidad(request));
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Actualiza una cuenta: mapea, delega en el adapter y mapea la respuesta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async actualizar(
    numeroCuenta: string,
    request: UpdateAccountModel,
  ): Promise<AccountModel> {
    const entidad = await this.adapter.actualizar(
      numeroCuenta,
      this.mapper.actualizacionAEntidad(request),
    );
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Cambia el estado de una cuenta y devuelve el modelo actualizado.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async cambiarEstado(numeroCuenta: string, estado: boolean): Promise<AccountModel> {
    const entidad = await this.adapter.cambiarEstado(numeroCuenta, { estado });
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Obtiene una cuenta por numero y la mapea a modelo de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async porNumero(numeroCuenta: string): Promise<AccountModel> {
    const entidad = await this.adapter.porNumero(numeroCuenta);
    return this.mapper.respuestaAModel(entidad);
  }

  /**
   * @description Lista cuentas paginadas y mapea la pagina a modelos de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async listar(page: number, size: number): Promise<PageModel<AccountModel>> {
    const pagina = await this.adapter.listar(page, size);
    return this.mapper.paginaAModel(pagina);
  }

  /**
   * @description Lista las cuentas de un cliente y mapea la pagina a modelos de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async porCliente(
    clienteId: number,
    page: number,
    size: number,
  ): Promise<PageModel<AccountModel>> {
    const pagina = await this.adapter.porCliente(clienteId, page, size);
    return this.mapper.paginaAModel(pagina);
  }
}
