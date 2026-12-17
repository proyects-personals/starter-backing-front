import { Component, computed, inject, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import { DOCUMENT, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientInteractorContract, ReportsInteractorContract } from '@application';
import { APP_ROUTES, type ClientModel, type MovementReportModel } from '@domain';
import { SelectorBuscadorComponent, type SelectorOpcion } from '../selector-buscador.component';
import { CargandoOverlayComponent } from '../cargando-overlay.component';
import { SinDatosComponent } from '../sin-datos.component';
import { formatearFechaHora } from '../fecha.util';

/**
 * @description Tamano de pagina para cargar el catalogo de clientes del selector.
 * @author Steveen Cues
 * @version 3.0.0
 */
const TAMANIO_CATALOGO = 100;

/**
 * @description Pagina de reportes: selecciona un cliente con buscador, consulta su estado de cuenta por rango de fechas y permite descargar el PDF.
 * @author Steveen Cues
 * @version 3.2.0
 */
@Component({
  selector: 'app-reportes-page',
  imports: [
    DecimalPipe,
    FormsModule,
    SelectorBuscadorComponent,
    CargandoOverlayComponent,
    SinDatosComponent,
  ],
  templateUrl: './reportes-page.component.html',
  styleUrl: './reportes-page.component.scss',
})
export class ReportesPageComponent implements OnInit {
  private readonly interactor: ReportsInteractorContract = inject(ReportsInteractorContract);
  private readonly clientesInteractor: ClientInteractorContract = inject(ClientInteractorContract);
  private readonly document = inject(DOCUMENT);
  protected readonly routes = APP_ROUTES;
  protected readonly formatearFechaHora = formatearFechaHora;

  protected readonly clientes = signal<ClientModel[]>([]);
  protected readonly clienteId = signal('');
  protected readonly reporte = signal<MovementReportModel | null>(null);
  protected readonly cargando = signal(false);
  protected readonly cargandoCatalogo = signal(true);
  protected readonly error = signal('');
  protected readonly fechaInicio = signal('');
  protected readonly fechaFin = signal('');

  /**
   * @description Opciones del selector de clientes con el nombre como etiqueta.
   * @author Steveen Cues
   * @version 3.0.0
   */
  protected readonly opcionesClientes = computed<SelectorOpcion[]>(() =>
    this.clientes().map((cliente) => ({ id: String(cliente.clienteId), etiqueta: cliente.nombre })),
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
          this.clienteId.set(String(primero.clienteId));
        }
      })
      .catch((err: Error) => this.error.set(err.message))
      .finally(() => this.cargandoCatalogo.set(false));
  }

  /**
   * @description Reintenta la carga del catalogo de clientes tras un fallo de conexion.
   * @author Steveen Cues
   * @version 3.2.0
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
          this.clienteId.set(String(primero.clienteId));
        }
      })
      .catch((err: Error) => this.error.set(err.message))
      .finally(() => this.cargandoCatalogo.set(false));
  }

  /**
   * @description Construye los parametros de fechas solo con los valores diligenciados.
   * @author Steveen Cues
   * @version 3.0.0
   */
  private fechas(): { fechaInicio?: string; fechaFin?: string } {
    return {
      fechaInicio: this.fechaInicio() ? `${this.fechaInicio()}T00:00:00` : undefined,
      fechaFin: this.fechaFin() ? `${this.fechaFin()}T23:59:59` : undefined,
    };
  }

  /**
   * @description Indica si hay cliente seleccionado para habilitar los botones de consulta y descarga.
   * @author Steveen Cues
   * @version 3.3.0
   */
  protected readonly formularioValido = computed(() => this.clienteId().trim().length > 0);

  /**
   * @description Verifica que el rango de fechas sea coherente cuando ambas estan diligenciadas.
   * @author Steveen Cues
   * @version 3.3.0
   */
  private rangoValido(): boolean {
    return !this.fechaInicio() || !this.fechaFin() || this.fechaInicio() <= this.fechaFin();
  }

  /**
   * @description Consulta el estado de cuenta en JSON del cliente seleccionado.
   * @author Steveen Cues
   * @version 3.3.0
   */
  protected consultar(): void {
    if (!this.formularioValido()) {
      this.error.set('Selecciona un cliente');
      return;
    }
    if (!this.rangoValido()) {
      this.error.set('La fecha inicio debe ser menor o igual que la fecha fin');
      return;
    }
    const cliente = Number(this.clienteId());
    this.cargando.set(true);
    this.error.set('');
    this.reporte.set(null);
    const fechas = this.fechas();
    this.interactor
      .estadoCuenta(cliente, fechas.fechaInicio, fechas.fechaFin)
      .then((reporte) => this.reporte.set(reporte))
      .catch((err: Error) => this.error.set(err.message))
      .finally(() => this.cargando.set(false));
  }

  /**
   * @description Descarga el estado de cuenta en PDF usando el endpoint base64 y creando un enlace temporal.
   * @author Steveen Cues
   * @version 3.3.0
   */
  protected descargarPdf(): void {
    if (!this.formularioValido()) {
      this.error.set('Selecciona un cliente');
      return;
    }
    if (!this.rangoValido()) {
      this.error.set('La fecha inicio debe ser menor o igual que la fecha fin');
      return;
    }
    const cliente = Number(this.clienteId());
    this.cargando.set(true);
    this.error.set('');
    const fechas = this.fechas();
    this.interactor
      .estadoCuentaPdfBase64(cliente, fechas.fechaInicio, fechas.fechaFin)
      .then((pdf) => {
        const enlace = this.document.createElement('a');
        enlace.href = `data:application/pdf;base64,${pdf.pdfBase64}`;
        enlace.download = pdf.nombreArchivo;
        enlace.click();
      })
      .catch((err: Error) => this.error.set(err.message))
      .finally(() => this.cargando.set(false));
  }
}
