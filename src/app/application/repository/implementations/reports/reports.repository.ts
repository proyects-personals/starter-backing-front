import { Injectable, inject } from '@angular/core';
import type { ReportsRepositoryContract } from '@application';
import { ReportsAdapterContract, ReportsMapper } from '@application';
import type { MovementReportModel, PdfBase64Model } from '@domain';

/**
 * @description Repositorio concreto de reportes: orquesta el adapter (entidades) y el mapper (entidad a modelo).
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class ReportsRepository implements ReportsRepositoryContract {
  private readonly adapter: ReportsAdapterContract = inject(ReportsAdapterContract);
  private readonly mapper: ReportsMapper = inject(ReportsMapper);

  /**
   * @description Obtiene el estado de cuenta en JSON y lo mapea a modelo de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async estadoCuenta(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementReportModel> {
    const entidad = await this.adapter.estadoCuenta(clienteId, fechaInicio, fechaFin);
    return this.mapper.reporteAModel(entidad);
  }

  /**
   * @description Obtiene el estado de cuenta como PDF base64 y lo mapea a modelo de negocio.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public async estadoCuentaPdfBase64(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<PdfBase64Model> {
    const entidad = await this.adapter.estadoCuentaPdfBase64(clienteId, fechaInicio, fechaFin);
    return this.mapper.pdfAModel(entidad);
  }
}
