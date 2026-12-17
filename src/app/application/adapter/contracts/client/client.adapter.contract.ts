import type {
  ChangeStatusEntity,
  ClientEntity,
  CreateClientEntity,
  PageEntity,
  UpdateClientEntity,
} from '@domain';

/**
 * @description Contrato abstracto del adapter de clientes. El repositorio depende de esta clase y no de su implementacion concreta.
 * @author Steveen Cues
 * @version 2.0.0
 */
export abstract class ClientAdapterContract {
  /**
   * @description Crea un cliente y devuelve la entidad persistida por la API.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract crear(request: CreateClientEntity): Promise<ClientEntity>;

  /**
   * @description Actualiza los datos de un cliente existente y devuelve la entidad actualizada.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract actualizar(clienteId: number, request: UpdateClientEntity): Promise<ClientEntity>;

  /**
   * @description Activa o desactiva un cliente (eliminacion logica) y devuelve la entidad actualizada.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract cambiarEstado(
    clienteId: number,
    request: ChangeStatusEntity,
  ): Promise<ClientEntity>;

  /**
   * @description Obtiene un cliente por su identificador.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract porId(clienteId: number): Promise<ClientEntity>;

  /**
   * @description Obtiene el listado paginado de clientes con filtro de solo activos.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract listar(
    page: number,
    size: number,
    soloActivos: boolean,
  ): Promise<PageEntity<ClientEntity>>;
}
