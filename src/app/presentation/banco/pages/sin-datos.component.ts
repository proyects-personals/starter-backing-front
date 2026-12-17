import { Component, input, output } from '@angular/core';

/**
 * @description Panel de estado vacio o de fallo de servidor: muestra un icono, un titulo, un mensaje para recargar mas tarde, el detalle del error y un boton para reintentar; la variante vacio usa colores neutros para tablas sin datos.
 * @author Steveen Cues
 * @version 1.1.0
 */
@Component({
  selector: 'app-sin-datos',
  templateUrl: './sin-datos.component.html',
  styleUrl: './sin-datos.component.scss',
})
export class SinDatosComponent {
  /** Variante visual: error (rojo) o vacio (neutro). */
  public readonly variante = input<'error' | 'vacio'>('error');

  /** Titulo principal del panel. */
  public readonly titulo = input<string>('Sin informacion');

  /** Mensaje explicativo para el usuario. */
  public readonly mensaje = input<string>(
    'No se pudo conectar con el servidor. Recarga mas tarde.',
  );

  /** Detalle tecnico opcional con el error devuelto por la API. */
  public readonly detalle = input<string>('');

  /** Indica si se muestra el boton de reintentar. */
  public readonly mostrarReintentar = input<boolean>(true);

  /** Evento emitido cuando el usuario pide reintentar la operacion. */
  public readonly reintentar = output<void>();
}
