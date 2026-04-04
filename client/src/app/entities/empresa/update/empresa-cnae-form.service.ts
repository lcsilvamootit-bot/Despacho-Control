import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { IEmpresaCnae, NewEmpresaCnae } from '../empresa-cnae.model';

type EmpresaCnaeFormGroupContent = {
  id: FormControl<IEmpresaCnae['id'] | NewEmpresaCnae['id']>;
  codigoCnae: FormControl<IEmpresaCnae['codigoCnae']>;
  descricaoCnae: FormControl<IEmpresaCnae['descricaoCnae']>;
};

export type EmpresaCnaeFormGroup = FormGroup<EmpresaCnaeFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class EmpresaCnaeFormService {
  createEmpresaCnaeFormGroup(empresaCnae: IEmpresaCnae | NewEmpresaCnae = { id: null }): EmpresaCnaeFormGroup {
    return new FormGroup<EmpresaCnaeFormGroupContent>({
      id: new FormControl(
        { value: empresaCnae.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      codigoCnae: new FormControl(empresaCnae.codigoCnae, {
        validators: [Validators.required],
      }),
      descricaoCnae: new FormControl(empresaCnae.descricaoCnae),
    });
  }
}
