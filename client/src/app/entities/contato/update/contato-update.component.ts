import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { TipoContato } from 'app/entities/enumerations/tipo-contato.model';
import { ContatoService } from '../service/contato.service';
import { IContato } from '../contato.model';
import { ContatoFormGroup, ContatoFormService } from './contato-form.service';

@Component({
  selector: 'jhi-contato-update',
  templateUrl: './contato-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class ContatoUpdateComponent implements OnInit {
  isSaving = false;
  contato: IContato | null = null;
  tipoContatoValues = Object.keys(TipoContato);

  empresasSharedCollection: IEmpresa[] = [];

  protected contatoService = inject(ContatoService);
  protected contatoFormService = inject(ContatoFormService);
  protected empresaService = inject(EmpresaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ContatoFormGroup = this.contatoFormService.createContatoFormGroup();

  compareEmpresa = (o1: IEmpresa | null, o2: IEmpresa | null): boolean => this.empresaService.compareEmpresa(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ contato }) => {
      this.contato = contato;
      if (contato) {
        this.updateForm(contato);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const contato = this.contatoFormService.getContato(this.editForm);
    if (contato.id !== null) {
      this.subscribeToSaveResponse(this.contatoService.update(contato));
    } else {
      this.subscribeToSaveResponse(this.contatoService.create(contato));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IContato>>): void {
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

  protected updateForm(contato: IContato): void {
    this.contato = contato;
    this.contatoFormService.resetForm(this.editForm, contato);

    this.empresasSharedCollection = this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(
      this.empresasSharedCollection,
      contato.empresa,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.empresaService
      .query()
      .pipe(map((res: HttpResponse<IEmpresa[]>) => res.body ?? []))
      .pipe(map((empresas: IEmpresa[]) => this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(empresas, this.contato?.empresa)))
      .subscribe((empresas: IEmpresa[]) => (this.empresasSharedCollection = empresas));
  }
}
