import { Injectable } from '@angular/core';
import type {
  ClientEntity,
  ClientModel,
  CreateClientEntity,
  CreateClientModel,
  PageEntity,
  PageModel,
  UpdateClientEntity,
  UpdateClientModel,
} from '@domain';

/**
 * @description Mapper de clientes: transforma las entidades de la API en modelos de negocio y viceversa.
 * @author Steveen Cues
 * @version 1.1.0
 */
@Injectable({ providedIn: 'root' })
export class ClientMapper {
  /**
   * @description Convierte la entidad de respuesta de cliente en el modelo de negocio.
   * @author Steveen Cues
   * @version 1.1.0
   */
  public respuestaAModel(entidad: ClientEntity): ClientModel {
    return { ...entidad };
  }

  /**
   * @description Convierte una pagina de entidades de cliente en una pagina de modelos de negocio.
   * @author Steveen Cues
   * @version 1.1.0
   */
  public paginaAModel(pagina: PageEntity<ClientEntity>): PageModel<ClientModel> {
    return { ...pagina, content: pagina.content.map((entidad) => this.respuestaAModel(entidad)) };
  }

  /**
   * @description Convierte el modelo de creacion de cliente en la entidad de transporte.
   * @author Steveen Cues
   * @version 1.1.0
   */
  public creacionAEntidad(modelo: CreateClientModel): CreateClientEntity {
    return { ...modelo };
  }

  /**
   * @description Convierte el modelo de actualizacion de cliente en la entidad de transporte.
   * @author Steveen Cues
   * @version 1.1.0
   */
  public actualizacionAEntidad(modelo: UpdateClientModel): UpdateClientEntity {
    return { ...modelo };
  }
}
