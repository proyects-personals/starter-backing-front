import type { AccountModel, CreateAccountModel, PageModel, UpdateAccountModel } from '@domain';

/**
 * @description Contrato abstracto del repositorio de cuentas en terminos de modelos de negocio. El use case depende de esta clase y no de su implementacion concreta.
 * @author Steveen Cues
 * @version 1.0.0
 */
export abstract class AccountRepositoryContract {
  /**
   * @description Crea una cuenta bancaria y devuelve la cuenta persistida con el numero generado.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract crear(request: CreateAccountModel): Promise<AccountModel>;

  /**
   * @description Actualiza el tipo y/o estado de una cuenta existente y devuelve la cuenta actualizada.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract actualizar(
    numeroCuenta: string,
    request: UpdateAccountModel,
  ): Promise<AccountModel>;

  /**
   * @description Activa o desactiva una cuenta (eliminacion logica) y devuelve la cuenta actualizada.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract cambiarEstado(numeroCuenta: string, estado: boolean): Promise<AccountModel>;

  /**
   * @description Obtiene una cuenta por su numero.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract porNumero(numeroCuenta: string): Promise<AccountModel>;

  /**
   * @description Obtiene el listado paginado de cuentas.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract listar(page: number, size: number): Promise<PageModel<AccountModel>>;

  /**
   * @description Obtiene el listado paginado de cuentas de un cliente.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract porCliente(
    clienteId: number,
    page: number,
    size: number,
  ): Promise<PageModel<AccountModel>>;
}
