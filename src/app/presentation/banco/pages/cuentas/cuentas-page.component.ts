import { Component, inject, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { CargandoOverlayComponent } from '../cargando-overlay.component';
import { SinDatosComponent } from '../sin-datos.component';
import { AccountInteractorContract } from '@application';
import { APP_ROUTES, type AccountModel } from '@domain';

/**
 * @description Tamano de pagina del listado de cuentas.
 * @author Steveen Cues
 * @version 2.0.0
 */
const TAMANIO_PAGINA = 10;

/**
 * @description Pagina de listado de cuentas: consulta paginada con cambio de estado; la creacion se hace en su propia pagina.
 * @author Steveen Cues
 * @version 2.2.0
 */
@Component({
  selector: 'app-cuentas-page',
  imports: [DecimalPipe, RouterLink, CargandoOverlayComponent, SinDatosComponent],
  templateUrl: './cuentas-page.component.html',
  styleUrl: './cuentas-page.component.scss',
})
export class CuentasPageComponent implements OnInit {
  private readonly interactor: AccountInteractorContract = inject(AccountInteractorContract);
  protected readonly routes = APP_ROUTES;

  protected readonly cuentas = signal<AccountModel[]>([]);
  protected readonly cargando = signal(false);
  protected readonly error = signal('');
  protected readonly pagina = signal(0);
  protected readonly totalPaginas = signal(1);

  /**
   * @description Carga el listado paginado de cuentas desde la API.
   * @author Steveen Cues
   * @version 2.0.0
   */
  protected cargar(): void {
    this.cargando.set(true);
    this.error.set('');
    this.interactor
      .listar(this.pagina(), TAMANIO_PAGINA)
      .then((pagina) => {
        this.cuentas.set(pagina.content);
        this.totalPaginas.set(Math.max(pagina.totalPages, 1));
      })
      .catch((err: Error) => this.error.set(err.message))
      .finally(() => this.cargando.set(false));
  }

  /**
   * @description Inicializa la carga al montar la pagina.
   * @author Steveen Cues
   * @version 2.0.0
   */
  public ngOnInit(): void {
    this.cargar();
  }

  /**
   * @description Activa o desactiva una cuenta (eliminacion logica) mostrando el overlay de pantalla completa.
   * @author Steveen Cues
   * @version 2.1.0
   */
  protected alternarEstado(cuenta: AccountModel): void {
    this.cargando.set(true);
    this.error.set('');
    this.interactor
      .cambiarEstado(cuenta.numeroCuenta, !cuenta.estado)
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
