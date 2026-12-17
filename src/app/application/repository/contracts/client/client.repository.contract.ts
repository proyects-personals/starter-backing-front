import type { ClientModel, CreateClientModel, PageModel, UpdateClientModel } from '@domain';

/**
 * @description Contrato abstracto del repositorio de clientes en terminos de modelos de negocio. El use case depende de esta clase y no de su implementacion concreta.
 * @author Steveen Cues
 * @version 1.0.0
 */
export abstract class ClientRepositoryContract {
  /**
   * @description Crea un cliente y devuelve el modelo persistido.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract crear(request: CreateClientModel): Promise<ClientModel>;

  /**
   * @description Actualiza los datos de un cliente existente y devuelve el modelo actualizado.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract actualizar(clienteId: number, request: UpdateClientModel): Promise<ClientModel>;

  /**
   * @description Activa o desactiva un cliente (eliminacion logica) y devuelve el modelo actualizado.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract cambiarEstado(clienteId: number, estado: boolean): Promise<ClientModel>;

  /**
   * @description Obtiene un cliente por su identificador.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract porId(clienteId: number): Promise<ClientModel>;

  /**
   * @description Obtiene el listado paginado de clientes con filtro de solo activos.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract listar(
    page: number,
    size: number,
    soloActivos: boolean,
  ): Promise<PageModel<ClientModel>>;
}
