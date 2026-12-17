import { Component, computed, inject, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import { valorDeEntrada } from '../eventos.util';
import { capitalizarTexto } from '../texto.util';
import { CargandoOverlayComponent } from '../cargando-overlay.component';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClientInteractorContract } from '@application';
import { APP_ROUTES, type ClientModel } from '@domain';

/**
 * @description Longitud minima de la contrasena exigida por el backend.
 * @author Steveen Cues
 * @version 1.4.0
 */
const MINIMO_CONTRASENA = 4;

/**
 * @description Pagina de formulario de cliente: crea un cliente nuevo o edita uno existente segun la ruta; al guardar vuelve al listado.
 * @author Steveen Cues
 * @version 1.4.0
 */
@Component({
  selector: 'app-cliente-form-page',
  imports: [RouterLink, CargandoOverlayComponent],
  templateUrl: './cliente-form-page.component.html',
  styleUrl: './cliente-form-page.component.scss',
})
export class ClienteFormPageComponent implements OnInit {
  private readonly interactor: ClientInteractorContract = inject(ClientInteractorContract);
  private readonly ruta = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly routes = APP_ROUTES;

  protected readonly editandoId = signal<number | null>(null);
  protected readonly nombre = signal('');
  protected readonly direccion = signal('');
  protected readonly telefono = signal('');
  protected readonly contrasena = signal('');
  protected readonly cargando = signal(false);
  protected readonly error = signal('');

  /**
   * @description Carga los datos del cliente cuando la ruta es de edicion.
   * @author Steveen Cues
   * @version 1.1.0
   */
  public ngOnInit(): void {
    const parametro = this.ruta.snapshot.paramMap.get(APP_ROUTES.PARAM_ID);
    if (parametro) {
      const clienteId = Number(parametro);
      this.cargando.set(true);
      this.interactor
        .porId(clienteId)
        .then((cliente: ClientModel) => {
          this.editandoId.set(cliente.clienteId);
          this.nombre.set(cliente.nombre);
          this.direccion.set(cliente.direccion);
          this.telefono.set(cliente.telefono);
        })
        .catch((err: Error) => this.error.set(err.message))
        .finally(() => this.cargando.set(false));
    }
  }

  /**
   * @description Actualiza la senal del nombre con el valor del campo.
   * @author Steveen Cues
   * @version 1.1.0
   */
  protected alCambiarNombre(evento: Event): void {
    this.nombre.set(valorDeEntrada(evento));
  }

  /**
   * @description Actualiza la senal de la direccion con el valor del campo.
   * @author Steveen Cues
   * @version 1.1.0
   */
  protected alCambiarDireccion(evento: Event): void {
    this.direccion.set(valorDeEntrada(evento));
  }

  /**
   * @description Actualiza la senal del telefono con el valor del campo.
   * @author Steveen Cues
   * @version 1.1.0
   */
  protected alCambiarTelefono(evento: Event): void {
    this.telefono.set(valorDeEntrada(evento));
  }

  /**
   * @description Actualiza la senal de la contrasena con el valor del campo.
   * @author Steveen Cues
   * @version 1.1.0
   */
  protected alCambiarContrasena(evento: Event): void {
    this.contrasena.set(valorDeEntrada(evento));
  }

  /**
   * @description Indica si el formulario cumple las reglas para habilitar el boton de guardar.
   * @author Steveen Cues
   * @version 1.4.0
   */
  protected readonly formularioValido = computed(() => {
    const base =
      this.nombre().trim().length > 0 &&
      this.direccion().trim().length > 0 &&
      this.telefono().trim().length > 0;
    return this.editandoId() === null
      ? base && this.contrasena().length >= MINIMO_CONTRASENA
      : base;
  });

  /**
   * @description Guarda el cliente creando o actualizando con nombre y direccion en mayusculas y vuelve al listado.
   * @author Steveen Cues
   * @version 1.4.0
   */
  protected guardar(): void {
    if (!this.formularioValido()) {
      return;
    }
    const editando = this.editandoId();
    this.cargando.set(true);
    this.error.set('');
    const promesa =
      editando !== null
        ? this.interactor.actualizar(editando, {
            nombre: capitalizarTexto(this.nombre()),
            direccion: capitalizarTexto(this.direccion()),
            telefono: this.telefono(),
          })
        : this.interactor.crear({
            nombre: capitalizarTexto(this.nombre()),
            direccion: capitalizarTexto(this.direccion()),
            telefono: this.telefono(),
            contrasena: this.contrasena(),
          });
    promesa
      .then(() => this.router.navigate(['/', APP_ROUTES.BANCO, APP_ROUTES.CLIENTES]))
      .catch((err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      });
  }

  /**
   * @description Vuelve al listado sin guardar.
   * @author Steveen Cues
   * @version 1.1.0
   */
  protected cancelar(): void {
    void this.router.navigate(['/', APP_ROUTES.BANCO, APP_ROUTES.CLIENTES]);
  }
}
