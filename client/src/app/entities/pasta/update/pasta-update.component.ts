import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

import { IPasta, NewPasta } from '../pasta.model';
import { PastaService } from '../service/pasta.service';

@Component({
  standalone: true,
  selector: 'jhi-pasta-update',
  templateUrl: './pasta-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class PastaUpdateComponent implements OnInit {
  isSaving = false;
  pasta: IPasta | null = null;

  protected pastaService = inject(PastaService);
  protected activatedRoute = inject(ActivatedRoute);
  protected router = inject(Router);

  editForm = new FormGroup({
    id: new FormControl<string | null>(null),
    numero: new FormControl<number | null>(null),
  });

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ pasta }) => {
      this.pasta = pasta;
      if (pasta) {
        this.updateForm(pasta);
      }
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const pasta = this.editForm.getRawValue() as IPasta | NewPasta;
    if (pasta.id !== null) {
      this.subscribeToSaveResponse(this.pastaService.update(pasta as IPasta));
    } else {
      this.subscribeToSaveResponse(this.pastaService.create(pasta as NewPasta));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPasta>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for error handling
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(pasta: IPasta): void {
    this.editForm.patchValue(pasta);
  }
}
