/**
 * @description Convierte una fecha ISO de la API al formato legible dd/mm/yyyy hh:mm; si el texto no es una fecha ISO devuelve el original.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function formatearFechaHora(valor: string): string {
  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(valor);
  if (!coincidencia) {
    return valor;
  }
  const [, anio, mes, dia, horas, minutos] = coincidencia;
  return `${dia}/${mes}/${anio} ${horas}:${minutos}`;
}
