/**
 * @description Cliente del sistema bancario, espejo del ClientResponse del backend.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ClientModel {
  clienteId: number;
  nombre: string;
  direccion: string;
  telefono: string;
  estado: boolean;
}

/**
 * @description Datos de creacion de un cliente; la contrasena requiere minimo 4 caracteres.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface CreateClientModel {
  nombre: string;
  direccion: string;
  telefono: string;
  contrasena: string;
  estado?: boolean;
}

/**
 * @description Datos de actualizacion de un cliente existente.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface UpdateClientModel {
  nombre: string;
  direccion: string;
  telefono: string;
}
