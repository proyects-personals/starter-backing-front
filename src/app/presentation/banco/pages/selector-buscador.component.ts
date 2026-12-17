import { Component, computed, input, model, signal } from '@angular/core';
import { valorDeEntrada } from './eventos.util';

/**
 * @description Opcion del selector con identificador, etiqueta visible y texto de busqueda.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface SelectorOpcion {
  id: string;
  etiqueta: string;
}

/**
 * @description Selector con buscador: campo de texto que filtra la lista de opciones y permite elegir una; cierra al hacer click fuera usando un fondo invisible.
 * @author Steveen Cues
 * @version 2.0.0
 */
@Component({
  selector: 'app-selector-buscador',
  templateUrl: './selector-buscador.component.html',
  styleUrl: './selector-buscador.component.scss',
})
export class SelectorBuscadorComponent {
  /** Opciones disponibles para seleccionar. */
  public readonly opciones = input.required<SelectorOpcion[]>();

  /** Texto del placeholder del campo de busqueda. */
  public readonly placeholder = input<string>('Buscar...');

  /** Etiqueta visible sobre el selector. */
  public readonly etiqueta = input<string>('');

  /** Identificador de la opcion seleccionada. */
  public readonly seleccion = model.required<string>();

  protected readonly abierto = signal(false);
  protected readonly filtro = signal('');

  /**
   * @description Opciones filtradas por el texto de busqueda sobre la etiqueta.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected readonly opcionesFiltradas = computed(() => {
    const texto = this.filtro().trim().toLowerCase();
    if (!texto) {
      return this.opciones();
    }
    return this.opciones().filter((opcion) => opcion.etiqueta.toLowerCase().includes(texto));
  });

  /**
   * @description Etiqueta de la opcion seleccionada para mostrarla en el campo.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected readonly etiquetaSeleccionada = computed(() => {
    const seleccion = this.seleccion();
    const opcion = this.opciones().find((item) => item.id === seleccion);
    return opcion ? opcion.etiqueta : '';
  });

  /**
   * @description Abre o cierra la lista de opciones y limpia el filtro al abrir.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected alternar(): void {
    this.abierto.update((valor) => !valor);
    if (this.abierto()) {
      this.filtro.set('');
    }
  }

  /**
   * @description Actualiza el filtro de busqueda con el valor del campo.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected alFiltrar(evento: Event): void {
    this.filtro.set(valorDeEntrada(evento));
  }

  /**
   * @description Selecciona una opcion, cierra la lista y notifica con el identificador.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected seleccionar(opcion: SelectorOpcion): void {
    this.seleccion.set(opcion.id);
    this.abierto.set(false);
  }

  /**
   * @description Cierra la lista sin cambiar la seleccion.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected cerrar(): void {
    this.abierto.set(false);
  }
}
