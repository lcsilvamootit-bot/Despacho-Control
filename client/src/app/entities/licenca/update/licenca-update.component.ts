import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { OrgaoEmissor } from 'app/entities/enumerations/orgao-emissor.model';
import { TipoOperacao } from 'app/entities/enumerations/tipo-operacao.model';
import { StatusLicenca } from 'app/entities/enumerations/status-licenca.model';
import { LicencaService } from '../service/licenca.service';
import { ILicenca } from '../licenca.model';
import { LicencaFormGroup, LicencaFormService } from './licenca-form.service';

@Component({
  selector: 'jhi-licenca-update',
  templateUrl: './licenca-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class LicencaUpdateComponent implements OnInit {
  isSaving = false;
  licenca: ILicenca | null = null;
  orgaoEmissorValues = Object.keys(OrgaoEmissor);
  tipoOperacaoValues = Object.keys(TipoOperacao);
  statusLicencaValues = Object.keys(StatusLicenca);

  empresasSharedCollection: IEmpresa[] = [];

  protected dataUtils = inject(DataUtils);
  protected eventManager = inject(EventManager);
  protected licencaService = inject(LicencaService);
  protected licencaFormService = inject(LicencaFormService);
  protected empresaService = inject(EmpresaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: LicencaFormGroup = this.licencaFormService.createLicencaFormGroup();

  compareEmpresa = (o1: IEmpresa | null, o2: IEmpresa | null): boolean => this.empresaService.compareEmpresa(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ licenca }) => {
      this.licenca = licenca;
      if (licenca) {
        this.updateForm(licenca);
      }

      this.loadRelationshipsOptions();
    });
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  setFileData(event: Event, field: string, isImage: boolean): void {
    this.dataUtils.loadFileToForm(event, this.editForm, field, isImage).subscribe({
      error: (err: FileLoadError) =>
        this.eventManager.broadcast(new EventWithContent<AlertError>('despachoControlApp.error', { ...err, key: `error.file.${err.key}` })),
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const licenca = this.licencaFormService.getLicenca(this.editForm);
    if (licenca.id !== null) {
      this.subscribeToSaveResponse(this.licencaService.update(licenca));
    } else {
      this.subscribeToSaveResponse(this.licencaService.create(licenca));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ILicenca>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(licenca: ILicenca): void {
    this.licenca = licenca;
    this.licencaFormService.resetForm(this.editForm, licenca);

    this.empresasSharedCollection = this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(
      this.empresasSharedCollection,
      licenca.empresa,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.empresaService
      .query()
      .pipe(map((res: HttpResponse<IEmpresa[]>) => res.body ?? []))
      .pipe(map((empresas: IEmpresa[]) => this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(empresas, this.licenca?.empresa)))
      .subscribe((empresas: IEmpresa[]) => (this.empresasSharedCollection = empresas));
  }
}
