import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { IRepresentante } from '../representante.model';
import { RepresentanteService } from '../service/representante.service';
import { RepresentanteFormGroup, RepresentanteFormService } from './representante-form.service';

@Component({
  selector: 'jhi-representante-update',
  templateUrl: './representante-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class RepresentanteUpdateComponent implements OnInit {
  isSaving = false;
  representante: IRepresentante | null = null;

  empresasSharedCollection: IEmpresa[] = [];

  protected representanteService = inject(RepresentanteService);
  protected representanteFormService = inject(RepresentanteFormService);
  protected empresaService = inject(EmpresaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: RepresentanteFormGroup = this.representanteFormService.createRepresentanteFormGroup();

  compareEmpresa = (o1: IEmpresa | null, o2: IEmpresa | null): boolean => this.empresaService.compareEmpresa(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ representante }) => {
      this.representante = representante;
      if (representante) {
        this.updateForm(representante);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const representante = this.representanteFormService.getRepresentante(this.editForm);
    if (representante.id !== null) {
      this.subscribeToSaveResponse(this.representanteService.update(representante));
    } else {
      this.subscribeToSaveResponse(this.representanteService.create(representante));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IRepresentante>>): void {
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

  protected updateForm(representante: IRepresentante): void {
    this.representante = representante;
    this.representanteFormService.resetForm(this.editForm, representante);

    this.empresasSharedCollection = this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(
      this.empresasSharedCollection,
      representante.empresa,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.empresaService
      .query()
      .pipe(map((res: HttpResponse<IEmpresa[]>) => res.body ?? []))
      .pipe(
        map((empresas: IEmpresa[]) => this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(empresas, this.representante?.empresa)),
      )
      .subscribe((empresas: IEmpresa[]) => (this.empresasSharedCollection = empresas));
  }
}
