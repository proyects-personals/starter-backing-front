import type {
  AccountEntity,
  ChangeStatusEntity,
  CreateAccountEntity,
  PageEntity,
  UpdateAccountEntity,
} from '@domain';

/**
 * @description Contrato abstracto del adapter de cuentas. El repositorio depende de esta clase y no de su implementacion concreta.
 * @author Steveen Cues
 * @version 2.0.0
 */
export abstract class AccountAdapterContract {
  /**
   * @description Crea una cuenta bancaria y devuelve la cuenta persistida con el numero generado por la API.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract crear(request: CreateAccountEntity): Promise<AccountEntity>;

  /**
   * @description Actualiza el tipo y/o estado de una cuenta existente y devuelve la cuenta actualizada.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract actualizar(
    numeroCuenta: string,
    request: UpdateAccountEntity,
  ): Promise<AccountEntity>;

  /**
   * @description Activa o desactiva una cuenta (eliminacion logica) y devuelve la cuenta actualizada.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract cambiarEstado(
    numeroCuenta: string,
    request: ChangeStatusEntity,
  ): Promise<AccountEntity>;

  /**
   * @description Obtiene una cuenta por su numero.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract porNumero(numeroCuenta: string): Promise<AccountEntity>;

  /**
   * @description Obtiene el listado paginado de cuentas.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract listar(page: number, size: number): Promise<PageEntity<AccountEntity>>;

  /**
   * @description Obtiene el listado paginado de cuentas de un cliente.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract porCliente(
    clienteId: number,
    page: number,
    size: number,
  ): Promise<PageEntity<AccountEntity>>;
}
