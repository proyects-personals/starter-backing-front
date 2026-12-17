import { Injectable } from '@angular/core';
import type {
  AccountEntity,
  AccountModel,
  CreateMovementEntity,
  CreateMovementModel,
  MovementEntity,
  MovementListItemEntity,
  MovementListItemModel,
  MovementModel,
  PageEntity,
  PageModel,
  UpdateMovementEntity,
  UpdateMovementModel,
} from '@domain';

/**
 * @description Mapper de movimientos: transforma las entidades de la API en modelos de negocio y viceversa, mapeando la cuenta anidada con su cliente.
 * @author Steveen Cues
 * @version 1.2.0
 */
@Injectable({ providedIn: 'root' })
export class MovementsMapper {
  /**
   * @description Convierte la entidad de respuesta de movimiento en el modelo de negocio, mapeando su cuenta anidada.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public respuestaAModel(entidad: MovementEntity): MovementModel {
    return {
      ...entidad,
      cuenta: entidad.cuenta ? this.cuentaAModel(entidad.cuenta) : null,
    };
  }

  /**
   * @description Convierte una pagina de entidades de movimiento en una pagina de modelos de negocio.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public paginaAModel(pagina: PageEntity<MovementEntity>): PageModel<MovementModel> {
    return { ...pagina, content: pagina.content.map((entidad) => this.respuestaAModel(entidad)) };
  }

  /**
   * @description Convierte la entidad de la fila del listado por cliente en el modelo de negocio.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public filaAModel(entidad: MovementListItemEntity): MovementListItemModel {
    return { ...entidad };
  }

  /**
   * @description Convierte el modelo de registro de movimiento en la entidad de transporte.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public creacionAEntidad(modelo: CreateMovementModel): CreateMovementEntity {
    return { ...modelo };
  }

  /**
   * @description Convierte el modelo de edicion de movimiento en la entidad de transporte.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public actualizacionAEntidad(modelo: UpdateMovementModel): UpdateMovementEntity {
    return { ...modelo };
  }

  /**
   * @description Convierte la entidad de la cuenta anidada en el modelo de negocio, incluyendo su cliente.
   * @author Steveen Cues
   * @version 1.2.0
   */
  private cuentaAModel(
    entidad: NonNullable<MovementEntity['cuenta']>,
  ): NonNullable<MovementModel['cuenta']> {
    return {
      numeroCuenta: entidad.numeroCuenta,
      cliente: entidad.cliente ? this.clienteAModel(entidad.cliente) : null,
      tipoCuenta: entidad.tipoCuenta,
      saldoInicial: entidad.saldoInicial,
      saldoDisponible: entidad.saldoDisponible,
      estado: entidad.estado,
    };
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
