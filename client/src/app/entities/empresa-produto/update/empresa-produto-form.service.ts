import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IEmpresaProduto, NewEmpresaProduto } from '../empresa-produto.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IEmpresaProduto for edit and NewEmpresaProdutoFormGroupInput for create.
 */
type EmpresaProdutoFormGroupInput = IEmpresaProduto | PartialWithRequiredKeyOf<NewEmpresaProduto>;

type EmpresaProdutoFormDefaults = Pick<NewEmpresaProduto, 'id'>;

type EmpresaProdutoFormGroupContent = {
  id: FormControl<IEmpresaProduto['id'] | NewEmpresaProduto['id']>;
  cotaMaximaKgAno: FormControl<IEmpresaProduto['cotaMaximaKgAno']>;
  empresa: FormControl<IEmpresaProduto['empresa']>;
  produto: FormControl<IEmpresaProduto['produto']>;
};

export type EmpresaProdutoFormGroup = FormGroup<EmpresaProdutoFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class EmpresaProdutoFormService {
  createEmpresaProdutoFormGroup(empresaProduto: EmpresaProdutoFormGroupInput = { id: null }): EmpresaProdutoFormGroup {
    const empresaProdutoRawValue = {
      ...this.getFormDefaults(),
      ...empresaProduto,
    };
    return new FormGroup<EmpresaProdutoFormGroupContent>({
      id: new FormControl(
        { value: empresaProdutoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      cotaMaximaKgAno: new FormControl(empresaProdutoRawValue.cotaMaximaKgAno),
      empresa: new FormControl(empresaProdutoRawValue.empresa),
      produto: new FormControl(empresaProdutoRawValue.produto),
    });
  }

  getEmpresaProduto(form: EmpresaProdutoFormGroup): IEmpresaProduto | NewEmpresaProduto {
    return form.getRawValue() as IEmpresaProduto | NewEmpresaProduto;
  }

  resetForm(form: EmpresaProdutoFormGroup, empresaProduto: EmpresaProdutoFormGroupInput): void {
    const empresaProdutoRawValue = { ...this.getFormDefaults(), ...empresaProduto };
    form.reset(
      {
        ...empresaProdutoRawValue,
        id: { value: empresaProdutoRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): EmpresaProdutoFormDefaults {
    return {
      id: null,
    };
  }
}
