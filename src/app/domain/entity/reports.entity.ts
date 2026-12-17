import type { MovementEntity, TipoCuenta } from '@domain';

/**
 * @description Entidad de la cuenta resumida dentro del estado de cuenta.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface AccountReportEntity {
  numeroCuenta: string;
  tipoCuenta: TipoCuenta;
  saldoInicial: number;
  saldoDisponible: number;
  estado: boolean;
}

/**
 * @description Entidad de respuesta del estado de cuenta del cliente con cuentas, movimientos anidados y totales.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface MovementReportEntity {
  clienteId: number;
  nombreCliente: string;
  fechaInicio: string | null;
  fechaFin: string | null;
  cuentas: AccountReportEntity[];
  movimientos: MovementEntity[];
  totalCreditos: number;
  totalDebitos: number;
  saldoTotal: number;
}

/**
 * @description Entidad de respuesta del PDF del estado de cuenta en base64.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface PdfBase64Entity {
  nombreArchivo: string;
  pdfBase64: string;
}
