import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { IProdutoControlado } from 'app/entities/produto-controlado/produto-controlado.model';
import { ProdutoControladoService } from 'app/entities/produto-controlado/service/produto-controlado.service';
import { EmpresaProdutoService } from '../service/empresa-produto.service';
import { IEmpresaProduto } from '../empresa-produto.model';
import { EmpresaProdutoFormGroup, EmpresaProdutoFormService } from './empresa-produto-form.service';

@Component({
  selector: 'jhi-empresa-produto-update',
  templateUrl: './empresa-produto-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class EmpresaProdutoUpdateComponent implements OnInit {
  isSaving = false;
  empresaProduto: IEmpresaProduto | null = null;

  empresasSharedCollection: IEmpresa[] = [];
  produtoControladosSharedCollection: IProdutoControlado[] = [];

  protected empresaProdutoService = inject(EmpresaProdutoService);
  protected empresaProdutoFormService = inject(EmpresaProdutoFormService);
  protected empresaService = inject(EmpresaService);
  protected produtoControladoService = inject(ProdutoControladoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: EmpresaProdutoFormGroup = this.empresaProdutoFormService.createEmpresaProdutoFormGroup();

  compareEmpresa = (o1: IEmpresa | null, o2: IEmpresa | null): boolean => this.empresaService.compareEmpresa(o1, o2);

  compareProdutoControlado = (o1: IProdutoControlado | null, o2: IProdutoControlado | null): boolean =>
    this.produtoControladoService.compareProdutoControlado(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ empresaProduto }) => {
      this.empresaProduto = empresaProduto;
      if (empresaProduto) {
        this.updateForm(empresaProduto);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const empresaProduto = this.empresaProdutoFormService.getEmpresaProduto(this.editForm);
    if (empresaProduto.id !== null) {
      this.subscribeToSaveResponse(this.empresaProdutoService.update(empresaProduto));
    } else {
      this.subscribeToSaveResponse(this.empresaProdutoService.create(empresaProduto));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IEmpresaProduto>>): void {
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

  protected updateForm(empresaProduto: IEmpresaProduto): void {
    this.empresaProduto = empresaProduto;
    this.empresaProdutoFormService.resetForm(this.editForm, empresaProduto);

    this.empresasSharedCollection = this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(
      this.empresasSharedCollection,
      empresaProduto.empresa,
    );
    this.produtoControladosSharedCollection = this.produtoControladoService.addProdutoControladoToCollectionIfMissing<IProdutoControlado>(
      this.produtoControladosSharedCollection,
      empresaProduto.produto,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.empresaService
      .query()
      .pipe(map((res: HttpResponse<IEmpresa[]>) => res.body ?? []))
      .pipe(
        map((empresas: IEmpresa[]) =>
          this.empresaService.addEmpresaToCollectionIfMissing<IEmpresa>(empresas, this.empresaProduto?.empresa),
        ),
      )
      .subscribe((empresas: IEmpresa[]) => (this.empresasSharedCollection = empresas));

    this.produtoControladoService
      .query()
      .pipe(map((res: HttpResponse<IProdutoControlado[]>) => res.body ?? []))
      .pipe(
        map((produtoControlados: IProdutoControlado[]) =>
          this.produtoControladoService.addProdutoControladoToCollectionIfMissing<IProdutoControlado>(
            produtoControlados,
            this.empresaProduto?.produto,
          ),
        ),
      )
      .subscribe((produtoControlados: IProdutoControlado[]) => (this.produtoControladosSharedCollection = produtoControlados));
  }
}
