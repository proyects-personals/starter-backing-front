import { Injectable, inject } from '@angular/core';
import type { ReportsInteractorContract } from '@application';
import { GetAccountStatementPdfUsecase, GetAccountStatementUsecase } from '@application';
import type { MovementReportModel, PdfBase64Model } from '@domain';

/**
 * @description Interactor concreto de reportes: orquesta los use cases del modulo y los expone a la presentacion.
 * @author Steveen Cues
 * @version 2.1.0
 */
@Injectable({ providedIn: 'root' })
export class ReportsInteractor implements ReportsInteractorContract {
  private readonly estadoCuentaUseCase: GetAccountStatementUsecase = inject(
    GetAccountStatementUsecase,
  );
  private readonly estadoCuentaPdfUseCase: GetAccountStatementPdfUsecase = inject(
    GetAccountStatementPdfUsecase,
  );

  /**
   * @description Obtiene el estado de cuenta en JSON delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public estadoCuenta(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<MovementReportModel> {
    return this.estadoCuentaUseCase.ejecutar(clienteId, fechaInicio, fechaFin);
  }

  /**
   * @description Obtiene el estado de cuenta como PDF base64 delegando en su use case.
   * @author Steveen Cues
   * @version 2.1.0
   */
  public estadoCuentaPdfBase64(
    clienteId: number,
    fechaInicio?: string,
    fechaFin?: string,
  ): Promise<PdfBase64Model> {
    return this.estadoCuentaPdfUseCase.ejecutar(clienteId, fechaInicio, fechaFin);
  }
}
