import type { MovementReportModel, PdfBase64Model } from '@domain';

/**
 * @description Contrato abstracto del interactor de reportes o estado de cuenta. La presentacion depende de esta clase y no de su implementacion concreta.
 * @author Steveen Cues
 * @version 1.0.0
 */
export abstract class ReportsInteractorContract {
  /**
   * @description Obtiene el estado de cuenta del cliente en JSON para un rango de fechas opcional.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract estadoCuenta(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementReportModel>;

  /**
   * @description Obtiene el estado de cuenta como PDF codificado en base64 para un rango de fechas opcional.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public abstract estadoCuentaPdfBase64(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<PdfBase64Model>;
}
