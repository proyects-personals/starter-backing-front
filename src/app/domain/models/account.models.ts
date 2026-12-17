import type { ClientModel } from '@domain';

/**
 * @description Tipos de cuenta soportados por el sistema bancario.
 * @author Steveen Cues
 * @version 1.1.0
 */
export type TipoCuenta = 'AHORROS' | 'CORRIENTE';

/**
 * @description Cuenta bancaria de negocio con el cliente anidado y el saldo disponible calculado por el backend.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface AccountModel {
  numeroCuenta: string;
  cliente: ClientModel | null;
  tipoCuenta: TipoCuenta;
  saldoInicial: number;
  saldoDisponible: number;
  estado: boolean;
}

/**
 * @description Datos de creacion de una cuenta bancaria.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface CreateAccountModel {
  clienteId: number;
  tipoCuenta: TipoCuenta;
  saldoInicial: number;
}

/**
 * @description Datos de actualizacion de una cuenta; el saldo solo cambia por movimientos.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface UpdateAccountModel {
  tipoCuenta?: TipoCuenta;
  estado?: boolean;
}
