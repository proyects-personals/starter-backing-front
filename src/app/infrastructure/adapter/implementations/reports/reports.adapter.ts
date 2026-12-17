import { Injectable } from '@angular/core';
import { API_ENDPOINTS, type MovementReportEntity, type PdfBase64Entity } from '@domain';
import type { ReportsAdapterContract } from '@application';
import { buildHttpUrl, httpGet } from '@infrastructure/helpers/http.helper';

/**
 * @description Adapter concreto de reportes: extiende el contrato abstracto y ejecuta las llamadas HTTP reales contra la API de Spring Boot. Solo manipula entidades de transporte, nunca modelos de negocio.
 * @author Steveen Cues
 * @version 2.1.0
 */
@Injectable({ providedIn: 'root' })
export class ReportsAdapter implements ReportsAdapterContract {
  /**
   * @description Obtiene el estado de cuenta del cliente en JSON para un rango de fechas opcional.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async estadoCuenta(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementReportEntity> {
    const filtros: Record<string, string> = { clienteId: String(clienteId) };
    if (fechaInicio) {
      filtros['fechaInicio'] = fechaInicio;
    }
    if (fechaFin) {
      filtros['fechaFin'] = fechaFin;
    }
    return httpGet<MovementReportEntity>(buildHttpUrl(API_ENDPOINTS.REPORTES, filtros));
  }

  /**
   * @description Obtiene el estado de cuenta como PDF codificado en base64 para un rango de fechas opcional.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public async estadoCuentaPdfBase64(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<PdfBase64Entity> {
    const filtros: Record<string, string> = { clienteId: String(clienteId) };
    if (fechaInicio) {
      filtros['fechaInicio'] = fechaInicio;
    }
    if (fechaFin) {
      filtros['fechaFin'] = fechaFin;
    }
    return httpGet<PdfBase64Entity>(buildHttpUrl(API_ENDPOINTS.REPORTES, 'pdf-base64', filtros));
  }
}
