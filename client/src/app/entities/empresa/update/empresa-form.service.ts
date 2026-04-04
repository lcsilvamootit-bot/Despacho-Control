import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IEmpresa, NewEmpresa } from '../empresa.model';
import { StatusEmpresa } from 'app/entities/enumerations/status-empresa.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IEmpresa for edit and NewEmpresaFormGroupInput for create.
 */
type EmpresaFormGroupInput = IEmpresa | PartialWithRequiredKeyOf<NewEmpresa>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IEmpresa | NewEmpresa> = Omit<T, 'createdAt'> & {
  createdAt?: string | null;
};

type EmpresaFormRawValue = FormValueOf<IEmpresa>;

type NewEmpresaFormRawValue = FormValueOf<NewEmpresa>;

type EmpresaFormDefaults = Pick<NewEmpresa, 'id' | 'createdAt' | 'status'>;

type EmpresaFormGroupContent = {
  id: FormControl<EmpresaFormRawValue['id'] | NewEmpresa['id']>;
  razaoSocial: FormControl<EmpresaFormRawValue['razaoSocial']>;
  nomeFantasia: FormControl<EmpresaFormRawValue['nomeFantasia']>;
  cnpj: FormControl<EmpresaFormRawValue['cnpj']>;
  ie: FormControl<EmpresaFormRawValue['ie']>;
  im: FormControl<EmpresaFormRawValue['im']>;
  porte: FormControl<EmpresaFormRawValue['porte']>;
  categoria: FormControl<EmpresaFormRawValue['categoria']>;
  status: FormControl<EmpresaFormRawValue['status']>;
  createdAt: FormControl<EmpresaFormRawValue['createdAt']>;
  cnaePrimario: FormControl<EmpresaFormRawValue['cnaePrimario']>;
  cnaePrimarioDescricao: FormControl<EmpresaFormRawValue['cnaePrimarioDescricao']>;
  pasta: FormControl<EmpresaFormRawValue['pasta']>;
};

export type EmpresaFormGroup = FormGroup<EmpresaFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class EmpresaFormService {
  createEmpresaFormGroup(empresa: EmpresaFormGroupInput = { id: null }): EmpresaFormGroup {
    const empresaRawValue = this.convertEmpresaToEmpresaRawValue({
      ...this.getFormDefaults(),
      ...empresa,
    });
    return new FormGroup<EmpresaFormGroupContent>({
      id: new FormControl(
        { value: empresaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      razaoSocial: new FormControl(empresaRawValue.razaoSocial, {
        validators: [Validators.required],
      }),
      nomeFantasia: new FormControl(empresaRawValue.nomeFantasia, {
        validators: [Validators.required],
      }),
      cnpj: new FormControl(empresaRawValue.cnpj, {
        validators: [Validators.required],
      }),
      ie: new FormControl(empresaRawValue.ie),
      im: new FormControl(empresaRawValue.im),
      porte: new FormControl(empresaRawValue.porte),
      categoria: new FormControl(empresaRawValue.categoria),
      status: new FormControl(empresaRawValue.status),
      createdAt: new FormControl(empresaRawValue.createdAt),
      cnaePrimario: new FormControl(empresaRawValue.cnaePrimario),
      cnaePrimarioDescricao: new FormControl(empresaRawValue.cnaePrimarioDescricao),
      pasta: new FormControl(empresaRawValue.pasta),
    });
  }

  getEmpresa(form: EmpresaFormGroup): IEmpresa | NewEmpresa {
    return this.convertEmpresaRawValueToEmpresa(form.getRawValue() as EmpresaFormRawValue | NewEmpresaFormRawValue);
  }

  resetForm(form: EmpresaFormGroup, empresa: EmpresaFormGroupInput): void {
    const empresaRawValue = this.convertEmpresaToEmpresaRawValue({ ...this.getFormDefaults(), ...empresa });
    form.reset(
      {
        ...empresaRawValue,
        id: { value: empresaRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): EmpresaFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdAt: currentTime,
      status: StatusEmpresa.ATIVO,
    };
  }

  private convertEmpresaRawValueToEmpresa(rawEmpresa: EmpresaFormRawValue | NewEmpresaFormRawValue): IEmpresa | NewEmpresa {
    return {
      ...rawEmpresa,
      createdAt: dayjs(rawEmpresa.createdAt, DATE_TIME_FORMAT),
    };
  }

  private convertEmpresaToEmpresaRawValue(
    empresa: IEmpresa | (Partial<NewEmpresa> & EmpresaFormDefaults),
  ): EmpresaFormRawValue | PartialWithRequiredKeyOf<NewEmpresaFormRawValue> {
    return {
      ...empresa,
      createdAt: empresa.createdAt ? empresa.createdAt.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
