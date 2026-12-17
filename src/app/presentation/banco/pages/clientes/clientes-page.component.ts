import { Component, computed, inject, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import { valorDeEntrada } from '../eventos.util';
import { CargandoOverlayComponent } from '../cargando-overlay.component';
import { SinDatosComponent } from '../sin-datos.component';
import { RouterLink } from '@angular/router';
import { ClientInteractorContract } from '@application';
import { APP_ROUTES, type ClientModel } from '@domain';

/**
 * @description Tamano de pagina del listado de clientes.
 * @author Steveen Cues
 * @version 2.0.0
 */
const TAMANIO_PAGINA = 10;

/**
 * @description Pagina de listado de clientes: consulta paginada con buscador y acciones de editar y cambiar estado; la creacion se hace en su propia pagina.
 * @author Steveen Cues
 * @version 2.2.0
 */
@Component({
  selector: 'app-clientes-page',
  imports: [RouterLink, CargandoOverlayComponent, SinDatosComponent],
  templateUrl: './clientes-page.component.html',
  styleUrl: './clientes-page.component.scss',
})
export class ClientesPageComponent implements OnInit {
  private readonly interactor: ClientInteractorContract = inject(ClientInteractorContract);
  protected readonly routes = APP_ROUTES;

  protected readonly clientes = signal<ClientModel[]>([]);
  protected readonly cargando = signal(false);
  protected readonly error = signal('');
  protected readonly busqueda = signal('');
  protected readonly pagina = signal(0);
  protected readonly totalPaginas = signal(1);

  /**
   * @description Actualiza la senal de busqueda con el valor del campo.
   * @author Steveen Cues
   * @version 2.0.0
   */
  protected alCambiarBusqueda(evento: Event): void {
    this.busqueda.set(valorDeEntrada(evento));
  }

  /**
   * @description Clientes filtrados por el texto de busqueda sobre nombre, direccion y telefono.
   * @author Steveen Cues
   * @version 2.0.0
   */
  protected readonly clientesFiltrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    if (!texto) {
      return this.clientes();
    }
    return this.clientes().filter(
      (cliente) =>
        cliente.nombre.toLowerCase().includes(texto) ||
        cliente.direccion.toLowerCase().includes(texto) ||
        cliente.telefono.includes(texto),
    );
  });

  /**
   * @description Carga el listado paginado de clientes desde la API.
   * @author Steveen Cues
   * @version 2.0.0
   */
  protected cargar(): void {
    this.cargando.set(true);
    this.error.set('');
    this.interactor
      .listar(this.pagina(), TAMANIO_PAGINA, false)
      .then((pagina) => {
        this.clientes.set(pagina.content);
        this.totalPaginas.set(Math.max(pagina.totalPages, 1));
      })
      .catch((err: Error) => this.error.set(err.message))
      .finally(() => this.cargando.set(false));
  }

  /**
   * @description Inicializa la carga del listado al montar la pagina.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public ngOnInit(): void {
    this.cargar();
  }

  /**
   * @description Activa o desactiva un cliente (eliminacion logica) mostrando el overlay de pantalla completa.
   * @author Steveen Cues
   * @version 2.1.0
   */
  protected alternarEstado(cliente: ClientModel): void {
    this.cargando.set(true);
    this.error.set('');
    this.interactor
      .cambiarEstado(cliente.clienteId, !cliente.estado)
      .then(() => this.cargar())
      .catch((err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      });
  }

  /**
   * @description Avanza a la pagina siguiente del listado.
   * @author Steveen Cues
   * @version 2.0.0
   */
  protected paginaSiguiente(): void {
    if (this.pagina() < this.totalPaginas() - 1) {
      this.pagina.update((valor) => valor + 1);
      this.cargar();
    }
  }

  /**
   * @description Retrocede a la pagina anterior del listado.
   * @author Steveen Cues
   * @version 2.0.0
   */
  protected paginaAnterior(): void {
    if (this.pagina() > 0) {
      this.pagina.update((valor) => valor - 1);
      this.cargar();
    }
  }
}
