import { Injectable, inject } from '@angular/core';
import { ReportsRepositoryContract } from '@application';
import type { MovementReportModel } from '@domain';

/**
 * @description Caso de uso del estado de cuenta en JSON: delega en el repositorio la consulta del reporte.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetAccountStatementUsecase {
  private readonly repository: ReportsRepositoryContract = inject(ReportsRepositoryContract);

  /**
   * @description Ejecuta la consulta del estado de cuenta del cliente en JSON.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementReportModel> {
    return this.repository.estadoCuenta(clienteId, fechaInicio, fechaFin);
  }
}
