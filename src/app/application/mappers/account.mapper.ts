import { Injectable } from '@angular/core';
import type {
  AccountEntity,
  AccountModel,
  CreateAccountEntity,
  CreateAccountModel,
  PageEntity,
  PageModel,
  UpdateAccountEntity,
  UpdateAccountModel,
} from '@domain';

/**
 * @description Mapper de cuentas: transforma las entidades de la API en modelos de negocio y viceversa, mapeando el cliente anidado.
 * @author Steveen Cues
 * @version 1.2.0
 */
@Injectable({ providedIn: 'root' })
export class AccountMapper {
  /**
   * @description Convierte la entidad de respuesta de cuenta en el modelo de negocio, mapeando su cliente anidado.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public respuestaAModel(entidad: AccountEntity): AccountModel {
    return {
      ...entidad,
      cliente: entidad.cliente ? this.clienteAModel(entidad.cliente) : null,
    };
  }

  /**
   * @description Convierte una pagina de entidades de cuenta en una pagina de modelos de negocio.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public paginaAModel(pagina: PageEntity<AccountEntity>): PageModel<AccountModel> {
    return { ...pagina, content: pagina.content.map((entidad) => this.respuestaAModel(entidad)) };
  }

  /**
   * @description Convierte el modelo de creacion de cuenta en la entidad de transporte.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public creacionAEntidad(modelo: CreateAccountModel): CreateAccountEntity {
    return { ...modelo };
  }

  /**
   * @description Convierte el modelo de actualizacion de cuenta en la entidad de transporte.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public actualizacionAEntidad(modelo: UpdateAccountModel): UpdateAccountEntity {
    return { ...modelo };
  }

  /**
   * @description Convierte la entidad del cliente anidado en el modelo de negocio.
   * @author Steveen Cues
   * @version 1.2.0
   */
  private clienteAModel(
    entidad: NonNullable<AccountEntity['cliente']>,
  ): NonNullable<AccountModel['cliente']> {
    return {
      clienteId: entidad.clienteId,
      nombre: entidad.nombre,
      direccion: entidad.direccion,
      telefono: entidad.telefono,
      estado: entidad.estado,
    };
  }
}
