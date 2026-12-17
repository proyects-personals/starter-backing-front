import { Component, computed, inject, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import {
  AccountInteractorContract,
  ClientInteractorContract,
  MovementsInteractorContract,
} from '@application';
import { APP_ROUTES, type AccountModel, type ClientModel, type MovementModel } from '@domain';
import { SelectorBuscadorComponent, type SelectorOpcion } from '../selector-buscador.component';
import { CargandoOverlayComponent } from '../cargando-overlay.component';
import { SinDatosComponent } from '../sin-datos.component';
import { formatearFechaHora } from '../fecha.util';

/**
 * @description Tamano de pagina del listado de movimientos por cuenta.
 * @author Steveen Cues
 * @version 4.0.0
 */
const TAMANIO_PAGINA = 20;

/**
 * @description Tamano de pagina para cargar los catalogos de clientes y cuentas.
 * @author Steveen Cues
 * @version 4.0.0
 */
const TAMANIO_CATALOGO = 100;

/**
 * @description Pagina de consulta de movimientos: selecciona cliente y cuenta con buscador, resuelve las cuentas por detras y muestra los movimientos.
 * @author Steveen Cues
 * @version 4.1.0
 */
@Component({
  selector: 'app-movimientos-page',
  imports: [
    DecimalPipe,
    RouterLink,
    SelectorBuscadorComponent,
    CargandoOverlayComponent,
    SinDatosComponent,
  ],
  templateUrl: './movimientos-page.component.html',
  styleUrl: './movimientos-page.component.scss',
})
export class MovimientosPageComponent implements OnInit {
  private readonly interactor: MovementsInteractorContract = inject(MovementsInteractorContract);
  private readonly clientesInteractor: ClientInteractorContract = inject(ClientInteractorContract);
  private readonly cuentasInteractor: AccountInteractorContract = inject(AccountInteractorContract);
  protected readonly routes = APP_ROUTES;
  protected readonly formatearFechaHora = formatearFechaHora;

  protected readonly clientes = signal<ClientModel[]>([]);
  protected readonly cuentas = signal<AccountModel[]>([]);
  protected readonly clienteId = signal('');
  protected readonly numeroCuenta = signal('');
  protected readonly movimientos = signal<MovementModel[]>([]);
  protected readonly cargando = signal(false);
  protected readonly cargandoCatalogo = signal(true);
  protected readonly error = signal('');
  protected readonly mensaje = signal('');

  /**
   * @description Opciones del selector de clientes con el nombre como etiqueta.
   * @author Steveen Cues
   * @version 4.0.0
   */
  protected readonly opcionesClientes = computed<SelectorOpcion[]>(() =>
    this.clientes().map((cliente) => ({ id: String(cliente.clienteId), etiqueta: cliente.nombre })),
  );

  /**
   * @description Opciones del selector de cuentas con numero y tipo como etiqueta.
   * @author Steveen Cues
   * @version 4.0.0
   */
  protected readonly opcionesCuentas = computed<SelectorOpcion[]>(() =>
    this.cuentas().map((cuenta) => ({
      id: cuenta.numeroCuenta,
      etiqueta: `${cuenta.numeroCuenta} - ${cuenta.tipoCuenta}`,
    })),
  );

  /**
   * @description Carga el catalogo de clientes y deja seleccionado el primero por defecto.
   * @author Steveen Cues
   * @version 4.1.0
   */
  public ngOnInit(): void {
    this.clientesInteractor
      .listar(0, TAMANIO_CATALOGO, false)
      .then((pagina) => {
        this.clientes.set(pagina.content);
        const primero = pagina.content[0];
        if (primero) {
          this.seleccionarCliente(String(primero.clienteId));
        }
      })
      .catch((err: Error) => this.error.set(err.message))
      .finally(() => this.cargandoCatalogo.set(false));
  }

  /**
   * @description Resuelve las cuentas del cliente seleccionado por detras y deja seleccionada la primera.
   * @author Steveen Cues
   * @version 4.0.0
   */
  protected seleccionarCliente(clienteId: string): void {
    this.clienteId.set(clienteId);
    this.cuentas.set([]);
    this.numeroCuenta.set('');
    this.movimientos.set([]);
    this.mensaje.set('');
    this.cargando.set(true);
    this.error.set('');
    this.cuentasInteractor
      .porCliente(Number(clienteId), 0, TAMANIO_CATALOGO)
      .then((pagina) => {
        this.cuentas.set(pagina.content);
        const primera = pagina.content[0];
        if (primera) {
          this.numeroCuenta.set(primera.numeroCuenta);
          this.buscar();
        } else {
          this.mensaje.set('El cliente no tiene cuentas');
          this.cargando.set(false);
        }
      })
      .catch((err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      });
  }

  /**
   * @description Resuelve la cuenta seleccionada y recarga sus movimientos.
   * @author Steveen Cues
   * @version 4.0.0
   */
  protected seleccionarCuenta(numeroCuenta: string): void {
    this.numeroCuenta.set(numeroCuenta);
    this.buscar();
  }

  /**
   * @description Busca los movimientos de la cuenta seleccionada.
   * @author Steveen Cues
   * @version 4.0.0
   */
  protected buscar(): void {
    const numero = this.numeroCuenta();
    if (!numero) {
      this.error.set('Selecciona una cuenta');
      return;
    }
    this.cargando.set(true);
    this.error.set('');
    this.mensaje.set('');
    this.interactor
      .porCuenta(numero, 0, TAMANIO_PAGINA)
      .then((pagina) => {
        this.movimientos.set(pagina.content);
        if (pagina.content.length === 0) {
          this.mensaje.set('La cuenta no tiene movimientos');
        }
      })
      .catch((err: Error) => {
        this.error.set(err.message);
        this.movimientos.set([]);
      })
      .finally(() => this.cargando.set(false));
  }

  /**
   * @description Reintenta la carga segun el contexto: sin cliente seleccionado recarga el catalogo, con cliente resuelve sus cuentas.
   * @author Steveen Cues
   * @version 4.1.0
   */
  protected reintentar(): void {
    if (this.clienteId()) {
      this.seleccionarCliente(this.clienteId());
      return;
    }
    this.error.set('');
    this.cargandoCatalogo.set(true);
    this.clientesInteractor
      .listar(0, TAMANIO_CATALOGO, false)
      .then((pagina) => {
        this.clientes.set(pagina.content);
        const primero = pagina.content[0];
        if (primero) {
          this.seleccionarCliente(String(primero.clienteId));
        }
      })
      .catch((err: Error) => this.error.set(err.message))
      .finally(() => this.cargandoCatalogo.set(false));
  }

  /**
   * @description Elimina un movimiento y revierte su efecto sobre el saldo.
   * @author Steveen Cues
   * @version 4.0.0
   */
  protected eliminar(movimiento: MovementModel): void {
    this.cargando.set(true);
    this.error.set('');
    this.interactor
      .eliminar(movimiento.movimientoId)
      .then(() => this.buscar())
      .catch((err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      });
  }
}
