import type { AccountEntity, TipoMovimiento } from '@domain';

/**
 * @description Entidad de registro de movimiento; el valor siempre es positivo.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface CreateMovementEntity {
  numeroCuenta: string;
  tipoMovimiento: TipoMovimiento;
  valor: number;
}

/**
 * @description Entidad de edicion de movimiento; el backend recalcula el saldo de la cuenta.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface UpdateMovementEntity {
  tipoMovimiento: TipoMovimiento;
  valor: number;
}

/**
 * @description Entidad de respuesta de movimiento con la cuenta anidada como objeto, el valor con signo y el saldo resultante.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface MovementEntity {
  movimientoId: number;
  cuenta: AccountEntity | null;
  fecha: string;
  tipoMovimiento: TipoMovimiento;
  valor: number;
  saldo: number;
}

/**
 * @description Entidad de la fila del listado de movimientos por cliente y fechas, con el formato del enunciado.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface MovementListItemEntity {
  fecha: string;
  cliente: string;
  numeroCuenta: string;
  tipo: string;
  saldoInicial: number;
  estado: boolean;
  movimiento: number;
  saldoDisponible: number;
}
