import { Component, input } from '@angular/core';

/**
 * @description Overlay de pantalla completa con skeleton giratorio que bloquea la interaccion mientras se ejecuta una operacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Component({
  selector: 'app-cargando-overlay',
  templateUrl: './cargando-overlay.component.html',
  styleUrl: './cargando-overlay.component.scss',
})
export class CargandoOverlayComponent {
  /** Mensaje visible bajo el skeleton. */
  public readonly mensaje = input<string>('Procesando...');
}
