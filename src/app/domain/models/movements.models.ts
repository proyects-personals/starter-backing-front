import type { AccountModel } from '@domain';

/**
 * @description Tipos de movimiento; el signo del valor lo aplica el backend.
 * @author Steveen Cues
 * @version 1.1.0
 */
export type TipoMovimiento = 'DEPOSITO' | 'RETIRO';

/**
 * @description Movimiento bancario de negocio con la cuenta anidada, el valor con signo y el saldo resultante.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface MovementModel {
  movimientoId: number;
  cuenta: AccountModel | null;
  fecha: string;
  tipoMovimiento: TipoMovimiento;
  valor: number;
  saldo: number;
}

/**
 * @description Datos de registro de un movimiento; el valor siempre es positivo.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface CreateMovementModel {
  numeroCuenta: string;
  tipoMovimiento: TipoMovimiento;
  valor: number;
}

/**
 * @description Datos de edicion de un movimiento; el backend recalcula el saldo de la cuenta.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface UpdateMovementModel {
  tipoMovimiento: TipoMovimiento;
  valor: number;
}

/**
 * @description Fila del listado de movimientos por cliente y fechas, con el formato del enunciado.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface MovementListItemModel {
  fecha: string;
  cliente: string;
  numeroCuenta: string;
  tipo: string;
  saldoInicial: number;
  estado: boolean;
  movimiento: number;
  saldoDisponible: number;
}
