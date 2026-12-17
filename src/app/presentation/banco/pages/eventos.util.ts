/**
 * @description Type guard que verifica si el objetivo del evento es un elemento de entrada y devuelve su valor.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function valorDeEntrada(evento: Event): string {
  const objetivo = evento.target;
  return objetivo instanceof HTMLInputElement ? objetivo.value : '';
}

/**
 * @description Type guard que verifica si el objetivo del evento es un selector y devuelve su valor.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function valorDeSelector(evento: Event): string {
  const objetivo = evento.target;
  return objetivo instanceof HTMLSelectElement ? objetivo.value : '';
}

/**
 * @description Convierte un identificador numerico a texto para comparaciones de seleccion en plantillas.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function idComoTexto(id: number): string {
  return String(id);
}
