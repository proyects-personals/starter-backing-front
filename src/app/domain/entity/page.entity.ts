/**
 * @description Pagina de transporte con la forma de un Page de Spring Data.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface PageEntity<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}
