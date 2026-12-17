import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { APP_ROUTES } from '@domain';

/**
 * @description Enlace de navegacion del sidebar del banco.
 * @author Steveen Cues
 * @version 1.0.0
 */
interface NavItem {
  ruta: string;
  etiqueta: string;
}

/**
 * @description Layout del modulo banco con sidebar de navegacion, header con el logo y zona de contenido; el sidebar se colapsa en movil.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Component({
  selector: 'app-banco-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './banco-layout.component.html',
  styleUrl: './banco-layout.component.scss',
})
export class BancoLayoutComponent {
  protected readonly routes = APP_ROUTES;
  protected readonly menuAbierto = signal(false);

  /**
   * @description Items de navegacion del sidebar.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected readonly items: NavItem[] = [
    { ruta: `/${APP_ROUTES.BANCO}/${APP_ROUTES.CLIENTES}`, etiqueta: 'Clientes' },
    { ruta: `/${APP_ROUTES.BANCO}/${APP_ROUTES.CUENTAS}`, etiqueta: 'Cuentas' },
    { ruta: `/${APP_ROUTES.BANCO}/${APP_ROUTES.MOVIMIENTOS}`, etiqueta: 'Movimientos' },
    { ruta: `/${APP_ROUTES.BANCO}/${APP_ROUTES.REPORTES}`, etiqueta: 'Reportes' },
  ];

  /**
   * @description Alterna la visibilidad del sidebar en movil.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  /**
   * @description Cierra el sidebar movil al navegar.
   * @author Steveen Cues
   * @version 1.0.0
   */
  protected cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}
