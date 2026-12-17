import type { MovementReportEntity, PdfBase64Entity } from '@domain';

/**
 * @description Contrato abstracto del adapter de reportes o estado de cuenta. El repositorio depende de esta clase y no de su implementacion concreta.
 * @author Steveen Cues
 * @version 2.0.0
 */
export abstract class ReportsAdapterContract {
  /**
   * @description Obtiene el estado de cuenta del cliente en JSON para un rango de fechas opcional.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract estadoCuenta(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementReportEntity>;

  /**
   * @description Obtiene el estado de cuenta como PDF codificado en base64 para un rango de fechas opcional.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public abstract estadoCuentaPdfBase64(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<PdfBase64Entity>;
}
