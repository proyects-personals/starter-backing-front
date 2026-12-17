/**
 * @description Entidad de creacion de cliente; la contrasena requiere minimo 4 caracteres.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface CreateClientEntity {
  nombre: string;
  direccion: string;
  telefono: string;
  contrasena: string;
  estado?: boolean;
}

/**
 * @description Entidad de actualizacion de cliente existente.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface UpdateClientEntity {
  nombre: string;
  direccion: string;
  telefono: string;
}

/**
 * @description Entidad de cambio de estado de un cliente.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ChangeStatusEntity {
  estado: boolean;
}

/**
 * @description Entidad de respuesta de cliente; la API nunca expone la contrasena.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ClientEntity {
  clienteId: number;
  nombre: string;
  direccion: string;
  telefono: string;
  estado: boolean;
}
