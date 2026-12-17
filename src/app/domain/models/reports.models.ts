import type { MovementModel, TipoCuenta } from '@domain';

/**
 * @description Cuenta resumida de negocio dentro del estado de cuenta.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface AccountReportModel {
  numeroCuenta: string;
  tipoCuenta: TipoCuenta;
  saldoInicial: number;
  saldoDisponible: number;
  estado: boolean;
}

/**
 * @description Estado de cuenta de negocio del cliente con cuentas, movimientos anidados y totales.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface MovementReportModel {
  clienteId: number;
  nombreCliente: string;
  fechaInicio: string | null;
  fechaFin: string | null;
  cuentas: AccountReportModel[];
  movimientos: MovementModel[];
  totalCreditos: number;
  totalDebitos: number;
  saldoTotal: number;
}

/**
 * @description PDF del estado de cuenta codificado en base64.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface PdfBase64Model {
  nombreArchivo: string;
  pdfBase64: string;
}
