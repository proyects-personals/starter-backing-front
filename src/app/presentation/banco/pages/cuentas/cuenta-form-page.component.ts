import { Component, computed, inject, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import { valorDeEntrada, valorDeSelector } from '../eventos.util';
import { CargandoOverlayComponent } from '../cargando-overlay.component';
import { Router, RouterLink } from '@angular/router';
import { AccountInteractorContract, ClientInteractorContract } from '@application';
import { APP_ROUTES, type ClientModel, type TipoCuenta } from '@domain';

/**
 * @description Tamano de pagina para cargar el catalogo de clientes del selector.
 * @author Steveen Cues
 * @version 1.0.0
 */
const TAMANIO_CATALOGO = 100;

/**
 * @description Pagina de creacion de cuenta: selecciona cliente, tipo y saldo inicial; al guardar vuelve al listado.
 * @author Steveen Cues
 * @version 1.2.0
 */
@Component({
  selector: 'app-cuenta-form-page',
  imports: [RouterLink, CargandoOverlayComponent],
  templateUrl: './cuenta-form-page.component.html',
  styleUrl: './cuenta-form-page.component.scss',
})
export class CuentaFormPageComponent implements OnInit {
  private readonly interactor: AccountInteractorContract = inject(AccountInteractorContract);
  private readonly clientesInteractor: ClientInteractorContract = inject(ClientInteractorContract);
  private readonly router = inject(Router);
  protected readonly routes = APP_ROUTES;

  protected readonly clientes = signal<ClientModel[]>([]);
  protected readonly clienteId = signal('');
  protected readonly tipoCuenta = signal<TipoCuenta>('AHORROS');
  protected readonly saldoInicial = signal('');
  protected readonly cargando = signal(false);
  protected readonly error = signal('');

  /**
   * @description Carga el catalogo de clientes para el selector.
   * @author Steveen Cues
   * @version 1.0.0
   */
  public ngOnInit(): void {
    this.clientesInteractor
      .listar(0, TAMANIO_CATALOGO, false)
      .then((pagina) => this.clientes.set(pagina.content))
      .catch((err: Error) => this.error.set(err.message));
  }

  /**
   * @description Actualiza la senal del cliente seleccionado con el valor del campo.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected alCambiarCliente(evento: Event): void {
    this.clienteId.set(valorDeSelector(evento));
  }

  /**
   * @description Actualiza la senal del tipo de cuenta con el valor del campo.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected alCambiarTipo(evento: Event): void {
    const valor = valorDeSelector(evento);
    this.tipoCuenta.set(valor === 'CORRIENTE' ? 'CORRIENTE' : 'AHORROS');
  }

  /**
   * @description Actualiza la senal del saldo inicial con el valor del campo.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected alCambiarSaldo(evento: Event): void {
    this.saldoInicial.set(valorDeEntrada(evento));
  }

  /**
   * @description Indica si el formulario cumple las reglas para habilitar el boton de guardar.
   * @author Steveen Cues
   * @version 1.2.0
   */
  protected readonly formularioValido = computed(() => {
    const saldo = Number(this.saldoInicial());
    return (
      this.clienteId().trim().length > 0 &&
      this.saldoInicial().trim().length > 0 &&
      !Number.isNaN(saldo) &&
      saldo >= 0
    );
  });

  /**
   * @description Guarda la nueva cuenta y vuelve al listado.
   * @author Steveen Cues
   * @version 1.2.0
   */
  protected guardar(): void {
    if (!this.formularioValido()) {
      return;
    }
    const cliente = Number(this.clienteId());
    const saldo = Number(this.saldoInicial());
    if (!cliente || Number.isNaN(saldo)) {
      this.error.set('Selecciona un cliente y un saldo inicial valido');
      return;
    }
    this.cargando.set(true);
    this.error.set('');
    this.interactor
      .crear({ clienteId: cliente, tipoCuenta: this.tipoCuenta(), saldoInicial: saldo })
      .then(() => this.router.navigate(['/', APP_ROUTES.BANCO, APP_ROUTES.CUENTAS]))
      .catch((err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      });
  }

  /**
   * @description Vuelve al listado sin guardar.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected cancelar(): void {
    void this.router.navigate(['/', APP_ROUTES.BANCO, APP_ROUTES.CUENTAS]);
  }
}
