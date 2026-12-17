import { Component, computed, inject, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  AccountInteractorContract,
  ClientInteractorContract,
  MovementsInteractorContract,
} from '@application';
import {
  APP_ROUTES,
  type AccountModel,
  type ClientModel,
  type MovementModel,
  type TipoMovimiento,
} from '@domain';
import { SelectorBuscadorComponent, type SelectorOpcion } from '../selector-buscador.component';
import { CargandoOverlayComponent } from '../cargando-overlay.component';
import { SinDatosComponent } from '../sin-datos.component';
import { valorDeEntrada, valorDeSelector } from '../eventos.util';

/**
 * @description Tamano de pagina para cargar los catalogos de clientes y cuentas.
 * @author Steveen Cues
 * @version 3.0.0
 */
const TAMANIO_CATALOGO = 100;

/**
 * @description Pagina de registro de movimiento: selecciona cliente y cuenta con buscador, registra un deposito o retiro y muestra el saldo resultante.
 * @author Steveen Cues
 * @version 3.1.0
 */
@Component({
  selector: 'app-movimiento-form-page',
  imports: [
    FormsModule,
    RouterLink,
    DecimalPipe,
    SelectorBuscadorComponent,
    CargandoOverlayComponent,
    SinDatosComponent,
  ],
  templateUrl: './movimiento-form-page.component.html',
  styleUrl: './movimiento-form-page.component.scss',
})
export class MovimientoFormPageComponent implements OnInit {
  private readonly interactor: MovementsInteractorContract = inject(MovementsInteractorContract);
  private readonly clientesInteractor: ClientInteractorContract = inject(ClientInteractorContract);
  private readonly cuentasInteractor: AccountInteractorContract = inject(AccountInteractorContract);
  private readonly router = inject(Router);
  protected readonly routes = APP_ROUTES;

  protected readonly clientes = signal<ClientModel[]>([]);
  protected readonly cuentas = signal<AccountModel[]>([]);
  protected readonly clienteId = signal('');
  protected readonly numeroCuenta = signal('');
  protected readonly tipoMovimiento = signal<TipoMovimiento>('DEPOSITO');
  protected readonly valor = signal('');
  protected readonly cargando = signal(false);
  protected readonly cargandoCatalogo = signal(true);
  protected readonly error = signal('');
  protected readonly registrado = signal<MovementModel | null>(null);

  /**
   * @description Opciones del selector de clientes con el nombre como etiqueta.
   * @author Steveen Cues
   * @version 3.0.0
   */
  protected readonly opcionesClientes = computed<SelectorOpcion[]>(() =>
    this.clientes().map((cliente) => ({ id: String(cliente.clienteId), etiqueta: cliente.nombre })),
  );

  /**
   * @description Opciones del selector de cuentas con numero y tipo como etiqueta.
   * @author Steveen Cues
   * @version 3.0.0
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
   * @version 3.1.0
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
   * @description Reintenta la carga del catalogo de clientes tras un fallo de conexion.
   * @author Steveen Cues
   * @version 3.1.0
   */
  protected reintentarCatalogo(): void {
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
   * @description Resuelve las cuentas del cliente seleccionado por detras y deja seleccionada la primera.
   * @author Steveen Cues
   * @version 3.0.0
   */
  protected seleccionarCliente(clienteId: string): void {
    this.clienteId.set(clienteId);
    this.cuentas.set([]);
    this.numeroCuenta.set('');
    this.registrado.set(null);
    this.cuentasInteractor
      .porCliente(Number(clienteId), 0, TAMANIO_CATALOGO)
      .then((pagina) => {
        this.cuentas.set(pagina.content);
        const primera = pagina.content[0];
        if (primera) {
          this.numeroCuenta.set(primera.numeroCuenta);
        }
      })
      .catch((err: Error) => this.error.set(err.message));
  }

  /**
   * @description Actualiza la senal del tipo de movimiento con el valor del campo.
   * @author Steveen Cues
   * @version 3.0.0
   */
  protected alCambiarTipo(evento: Event): void {
    const valor = valorDeSelector(evento);
    this.tipoMovimiento.set(valor === 'RETIRO' ? 'RETIRO' : 'DEPOSITO');
  }

  /**
   * @description Actualiza la senal del valor con el valor del campo.
   * @author Steveen Cues
   * @version 3.0.0
   */
  protected alCambiarValor(evento: Event): void {
    this.valor.set(valorDeEntrada(evento));
  }

  /**
   * @description Indica si el formulario cumple las reglas para habilitar el boton de registrar.
   * @author Steveen Cues
   * @version 3.2.0
   */
  protected readonly formularioValido = computed(() => {
    const monto = Number(this.valor());
    return (
      this.numeroCuenta().trim().length > 0 &&
      this.valor().trim().length > 0 &&
      !Number.isNaN(monto) &&
      monto > 0
    );
  });

  /**
   * @description Registra el movimiento y muestra el saldo resultante sin salir de la pagina.
   * @author Steveen Cues
   * @version 3.2.0
   */
  protected guardar(): void {
    if (!this.formularioValido()) {
      return;
    }
    const numero = this.numeroCuenta();
    const monto = Number(this.valor());
    if (!numero) {
      this.error.set('Selecciona una cuenta');
      return;
    }
    if (!monto || monto <= 0 || Number.isNaN(monto)) {
      this.error.set('El valor debe ser mayor que cero');
      return;
    }
    this.cargando.set(true);
    this.error.set('');
    this.registrado.set(null);
    this.interactor
      .registrar({ numeroCuenta: numero, tipoMovimiento: this.tipoMovimiento(), valor: monto })
      .then((movimiento) => {
        this.registrado.set(movimiento);
        this.valor.set('');
      })
      .catch((err: Error) => this.error.set(err.message))
      .finally(() => this.cargando.set(false));
  }

  /**
   * @description Vuelve al listado de movimientos.
   * @author Steveen Cues
   * @version 3.0.0
   */
  protected volver(): void {
    void this.router.navigate(['/', APP_ROUTES.BANCO, APP_ROUTES.MOVIMIENTOS]);
  }
}
