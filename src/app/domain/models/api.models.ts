/**
 * @description Pagina generica con la forma de un Page de Spring Data.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface PageModel<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

/**
 * @description Cuerpo uniforme de error de la API: timestamp, status, error, message y path.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ApiErrorModel {
  timestamp?: string;
  status?: number;
  error?: string;
  message?: string;
  path?: string;
}
