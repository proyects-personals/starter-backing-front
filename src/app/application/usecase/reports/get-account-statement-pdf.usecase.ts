import { Injectable, inject } from '@angular/core';
import { ReportsRepositoryContract } from '@application';
import type { PdfBase64Model } from '@domain';

/**
 * @description Caso de uso del estado de cuenta en PDF base64: delega en el repositorio la consulta del reporte.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: 'root' })
export class GetAccountStatementPdfUsecase {
  private readonly repository: ReportsRepositoryContract = inject(ReportsRepositoryContract);

  /**
   * @description Ejecuta la consulta del estado de cuenta como PDF codificado en base64.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ejecutar(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<PdfBase64Model> {
    return this.repository.estadoCuentaPdfBase64(clienteId, fechaInicio, fechaFin);
  }
}
