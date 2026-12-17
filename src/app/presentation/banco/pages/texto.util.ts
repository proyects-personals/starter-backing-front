/**
 * @description Convierte todo el texto a mayusculas, normaliza espacios multiples en uno y recorta los extremos.
 * @author Steveen Cues
 * @version 2.0.0
 */
export function capitalizarTexto(texto: string): string {
  return texto.trim().replace(/\s+/g, ' ').toUpperCase();
}
