import { Injectable } from '@angular/core';
import type {
  AccountReportEntity,
  AccountReportModel,
  MovementEntity,
  MovementModel,
  MovementReportEntity,
  MovementReportModel,
  PdfBase64Entity,
  PdfBase64Model,
} from '@domain';

/**
 * @description Mapper de reportes: transforma las entidades del estado de cuenta en modelos de negocio, mapeando cuentas y movimientos anidados.
 * @author Steveen Cues
 * @version 1.2.0
 */
@Injectable({ providedIn: 'root' })
export class ReportsMapper {
  /**
   * @description Convierte la entidad de respuesta del estado de cuenta en el modelo de negocio, mapeando cuentas y movimientos.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public reporteAModel(entidad: MovementReportEntity): MovementReportModel {
    return {
      ...entidad,
      cuentas: entidad.cuentas.map((cuenta) => this.cuentaAModel(cuenta)),
      movimientos: entidad.movimientos.map((movimiento) => this.movimientoAModel(movimiento)),
    };
  }

  /**
   * @description Convierte la entidad del PDF en base64 en el modelo de negocio.
   * @author Steveen Cues
   * @version 1.2.0
   */
  public pdfAModel(entidad: PdfBase64Entity): PdfBase64Model {
    return { ...entidad };
  }

  /**
   * @description Convierte una entidad de cuenta embebida en el reporte al modelo de negocio.
   * @author Steveen Cues
   * @version 1.2.0
   */
  private cuentaAModel(entidad: AccountReportEntity): AccountReportModel {
    return { ...entidad };
  }

  /**
   * @description Convierte una entidad de movimiento embebida en el reporte al modelo de negocio, mapeando su cuenta anidada con su cliente.
   * @author Steveen Cues
   * @version 1.2.0
   */
  private movimientoAModel(entidad: MovementEntity): MovementModel {
    return {
      ...entidad,
      cuenta: entidad.cuenta ? this.cuentaAnidadaAModel(entidad.cuenta) : null,
    };
  }

  /**
   * @description Convierte la cuenta anidada de un movimiento al modelo de negocio.
   * @author Steveen Cues
   * @version 1.2.0
   */
  private cuentaAnidadaAModel(
    entidad: NonNullable<MovementEntity['cuenta']>,
  ): NonNullable<MovementModel['cuenta']> {
    return {
      numeroCuenta: entidad.numeroCuenta,
      cliente: entidad.cliente
        ? {
            clienteId: entidad.cliente.clienteId,
            nombre: entidad.cliente.nombre,
            direccion: entidad.cliente.direccion,
            telefono: entidad.cliente.telefono,
            estado: entidad.cliente.estado,
          }
        : null,
      tipoCuenta: entidad.tipoCuenta,
      saldoInicial: entidad.saldoInicial,
      saldoDisponible: entidad.saldoDisponible,
      estado: entidad.estado,
    };
  }
}
