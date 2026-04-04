import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IRepresentante, NewRepresentante } from '../representante.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IRepresentante for edit and NewRepresentanteFormGroupInput for create.
 */
type RepresentanteFormGroupInput = IRepresentante | PartialWithRequiredKeyOf<NewRepresentante>;

type RepresentanteFormDefaults = Pick<NewRepresentante, 'id'>;

type RepresentanteFormGroupContent = {
  id: FormControl<IRepresentante['id'] | NewRepresentante['id']>;
  nomeCompleto: FormControl<IRepresentante['nomeCompleto']>;
  cpf: FormControl<IRepresentante['cpf']>;
  rg: FormControl<IRepresentante['rg']>;
  telefone: FormControl<IRepresentante['telefone']>;
  email: FormControl<IRepresentante['email']>;
  empresa: FormControl<IRepresentante['empresa']>;
};

export type RepresentanteFormGroup = FormGroup<RepresentanteFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class RepresentanteFormService {
  createRepresentanteFormGroup(representante: RepresentanteFormGroupInput = { id: null }): RepresentanteFormGroup {
    const representanteRawValue = {
      ...this.getFormDefaults(),
      ...representante,
    };
    return new FormGroup<RepresentanteFormGroupContent>({
      id: new FormControl(
        { value: representanteRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nomeCompleto: new FormControl(representanteRawValue.nomeCompleto, {
        validators: [Validators.required],
      }),
      cpf: new FormControl(representanteRawValue.cpf),
      rg: new FormControl(representanteRawValue.rg),
      telefone: new FormControl(representanteRawValue.telefone),
      email: new FormControl(representanteRawValue.email),
      empresa: new FormControl(representanteRawValue.empresa),
    });
  }

  getRepresentante(form: RepresentanteFormGroup): IRepresentante | NewRepresentante {
    return form.getRawValue() as IRepresentante | NewRepresentante;
  }

  resetForm(form: RepresentanteFormGroup, representante: RepresentanteFormGroupInput): void {
    const representanteRawValue = { ...this.getFormDefaults(), ...representante };
    form.reset(
      {
        ...representanteRawValue,
        id: { value: representanteRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): RepresentanteFormDefaults {
    return {
      id: null,
    };
  }
}
