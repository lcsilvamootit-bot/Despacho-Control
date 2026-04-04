import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IProdutoControlado } from '../produto-controlado.model';
import { ProdutoControladoService } from '../service/produto-controlado.service';
import { ProdutoControladoFormGroup, ProdutoControladoFormService } from './produto-controlado-form.service';

@Component({
  selector: 'jhi-produto-controlado-update',
  templateUrl: './produto-controlado-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class ProdutoControladoUpdateComponent implements OnInit {
  isSaving = false;
  produtoControlado: IProdutoControlado | null = null;

  protected produtoControladoService = inject(ProdutoControladoService);
  protected produtoControladoFormService = inject(ProdutoControladoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ProdutoControladoFormGroup = this.produtoControladoFormService.createProdutoControladoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ produtoControlado }) => {
      this.produtoControlado = produtoControlado;
      if (produtoControlado) {
        this.updateForm(produtoControlado);
      }
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const produtoControlado = this.produtoControladoFormService.getProdutoControlado(this.editForm);
    if (produtoControlado.id !== null) {
      this.subscribeToSaveResponse(this.produtoControladoService.update(produtoControlado));
    } else {
      this.subscribeToSaveResponse(this.produtoControladoService.create(produtoControlado));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IProdutoControlado>>): void {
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

  protected updateForm(produtoControlado: IProdutoControlado): void {
    this.produtoControlado = produtoControlado;
    this.produtoControladoFormService.resetForm(this.editForm, produtoControlado);
  }
}
