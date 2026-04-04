import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IDiretor, NewDiretor } from '../diretor.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IDiretor for edit and NewDiretorFormGroupInput for create.
 */
type DiretorFormGroupInput = IDiretor | PartialWithRequiredKeyOf<NewDiretor>;

type DiretorFormDefaults = Pick<NewDiretor, 'id' | 'isAssinantePrincipal'>;

type DiretorFormGroupContent = {
  id: FormControl<IDiretor['id'] | NewDiretor['id']>;
  nomeCompleto: FormControl<IDiretor['nomeCompleto']>;
  cpf: FormControl<IDiretor['cpf']>;
  rg: FormControl<IDiretor['rg']>;
  cargo: FormControl<IDiretor['cargo']>;
  profissao: FormControl<IDiretor['profissao']>;
  isAssinantePrincipal: FormControl<IDiretor['isAssinantePrincipal']>;
  empresa: FormControl<IDiretor['empresa']>;
};

export type DiretorFormGroup = FormGroup<DiretorFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class DiretorFormService {
  createDiretorFormGroup(diretor: DiretorFormGroupInput = { id: null }): DiretorFormGroup {
    const diretorRawValue = {
      ...this.getFormDefaults(),
      ...diretor,
    };
    return new FormGroup<DiretorFormGroupContent>({
      id: new FormControl(
        { value: diretorRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nomeCompleto: new FormControl(diretorRawValue.nomeCompleto, {
        validators: [Validators.required],
      }),
      cpf: new FormControl(diretorRawValue.cpf, {
        validators: [Validators.required],
      }),
      rg: new FormControl(diretorRawValue.rg, {
        validators: [Validators.required],
      }),
      cargo: new FormControl(diretorRawValue.cargo),
      profissao: new FormControl(diretorRawValue.profissao),
      isAssinantePrincipal: new FormControl(diretorRawValue.isAssinantePrincipal),
      empresa: new FormControl(diretorRawValue.empresa),
    });
  }

  getDiretor(form: DiretorFormGroup): IDiretor | NewDiretor {
    return form.getRawValue() as IDiretor | NewDiretor;
  }

  resetForm(form: DiretorFormGroup, diretor: DiretorFormGroupInput): void {
    const diretorRawValue = { ...this.getFormDefaults(), ...diretor };
    form.reset(
      {
        ...diretorRawValue,
        id: { value: diretorRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): DiretorFormDefaults {
    return {
      id: null,
      isAssinantePrincipal: false,
    };
  }
}
