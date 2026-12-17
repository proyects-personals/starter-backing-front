import type { ClientEntity, TipoCuenta } from '@domain';

/**
 * @description Entidad de creacion de cuenta bancaria.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface CreateAccountEntity {
  clienteId: number;
  tipoCuenta: TipoCuenta;
  saldoInicial: number;
}

/**
 * @description Entidad de actualizacion de cuenta; el saldo solo cambia por movimientos.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface UpdateAccountEntity {
  tipoCuenta?: TipoCuenta;
  estado?: boolean;
}

/**
 * @description Entidad de respuesta de cuenta con el cliente anidado como objeto y el saldo disponible de la tabla saldo.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface AccountEntity {
  numeroCuenta: string;
  cliente: ClientEntity | null;
  tipoCuenta: TipoCuenta;
  saldoInicial: number;
  saldoDisponible: number;
  estado: boolean;
}
