import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { IDiretor } from '../diretor.model';
import { DiretorService } from '../service/diretor.service';
import { DiretorFormGroup, DiretorFormService } from './diretor-form.service';

@Component({
  selector: 'jhi-diretor-update',
  templateUrl: './diretor-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class DiretorUpdateComponent implements OnInit {
  isSaving = false;
  diretor: IDiretor | null = null;

  empresasSharedCollection: IEmpresa[] = [];

  protected diretorService = inject(DiretorService);
  protected diretorFormService = inject(DiretorFormService);
  protected empresaService = inject(EmpresaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: DiretorFormGroup = this.diretorFormService.createDiretorFormGroup();

  compareEmpresa = (o1: IEmpresa | null, o2: IEmpresa | null): boolean => this.empresaService.compareEmpresa(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ diretor }) => {
      this.diretor = diretor;
      if (diretor) {
        this.updateForm(diretor);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const diretor = this.diretorFormService.getDiretor(this.editForm);
    if (diretor.id !== null) {
      this.subscribeToSaveResponse(this.diretorService.update(diretor));
    } else {
      this.subscribeToSaveResponse(this.diretorService.create(diretor));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IDiretor>>): void {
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

  protected updateForm(diretor: IDiretor): void {
    this.diretor = diretor;
    this.diretorFormService.resetForm(this.editForm, diretor);

    this.empresasSharedCollection = this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(
      this.empresasSharedCollection,
      diretor.empresa,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.empresaService
      .query()
      .pipe(map((res: HttpResponse<IEmpresa[]>) => res.body ?? []))
      .pipe(map((empresas: IEmpresa[]) => this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(empresas, this.diretor?.empresa)))
      .subscribe((empresas: IEmpresa[]) => (this.empresasSharedCollection = empresas));
  }
}
