import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IRoleItem, NewRoleItem } from '../role-item.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IRoleItem for edit and NewRoleItemFormGroupInput for create.
 */
type RoleItemFormGroupInput = IRoleItem | PartialWithRequiredKeyOf<NewRoleItem>;

type RoleItemFormDefaults = Pick<NewRoleItem, 'id'>;

type RoleItemFormGroupContent = {
  id: FormControl<IRoleItem['id'] | NewRoleItem['id']>;
  actionKey: FormControl<IRoleItem['actionKey']>;
  label: FormControl<IRoleItem['label']>;
};

export type RoleItemFormGroup = FormGroup<RoleItemFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class RoleItemFormService {
  createRoleItemFormGroup(roleItem: RoleItemFormGroupInput = { id: null }): RoleItemFormGroup {
    const roleItemRawValue = {
      ...this.getFormDefaults(),
      ...roleItem,
    };
    return new FormGroup<RoleItemFormGroupContent>({
      id: new FormControl(
        { value: roleItemRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      actionKey: new FormControl(roleItemRawValue.actionKey, {
        validators: [Validators.required, Validators.maxLength(100)],
      }),
      label: new FormControl(roleItemRawValue.label, {
        validators: [Validators.maxLength(100)],
      }),
    });
  }

  getRoleItem(form: RoleItemFormGroup): IRoleItem | NewRoleItem {
    return form.getRawValue() as IRoleItem | NewRoleItem;
  }

  resetForm(form: RoleItemFormGroup, roleItem: RoleItemFormGroupInput): void {
    const roleItemRawValue = { ...this.getFormDefaults(), ...roleItem };
    form.reset(
      {
        ...roleItemRawValue,
        id: { value: roleItemRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): RoleItemFormDefaults {
    return {
      id: null,
    };
  }
}
