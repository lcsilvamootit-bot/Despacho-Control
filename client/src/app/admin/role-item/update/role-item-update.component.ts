import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IRoleItem } from '../role-item.model';
import { RoleItemService } from '../service/role-item.service';
import { RoleItemFormGroup, RoleItemFormService } from './role-item-form.service';

@Component({
  selector: 'jhi-role-item-update',
  templateUrl: './role-item-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class RoleItemUpdateComponent implements OnInit {
  isSaving = false;
  roleItem: IRoleItem | null = null;

  protected roleItemService = inject(RoleItemService);
  protected roleItemFormService = inject(RoleItemFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: RoleItemFormGroup = this.roleItemFormService.createRoleItemFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ roleItem }) => {
      this.roleItem = roleItem;
      if (roleItem) {
        this.updateForm(roleItem);
      }
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const roleItem = this.roleItemFormService.getRoleItem(this.editForm);
    if (roleItem.id !== null) {
      this.subscribeToSaveResponse(this.roleItemService.update(roleItem));
    } else {
      this.subscribeToSaveResponse(this.roleItemService.create(roleItem));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IRoleItem>>): void {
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

  protected updateForm(roleItem: IRoleItem): void {
    this.roleItem = roleItem;
    this.roleItemFormService.resetForm(this.editForm, roleItem);
  }
}
