import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { ILicenca, NewLicenca } from '../licenca.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ILicenca for edit and NewLicencaFormGroupInput for create.
 */
type LicencaFormGroupInput = ILicenca | PartialWithRequiredKeyOf<NewLicenca>;

type LicencaFormDefaults = Pick<NewLicenca, 'id'>;

type LicencaFormGroupContent = {
  id: FormControl<ILicenca['id'] | NewLicenca['id']>;
  orgao: FormControl<ILicenca['orgao']>;
  servico: FormControl<ILicenca['servico']>;
  operacao: FormControl<ILicenca['operacao']>;
  motivosAlteracao: FormControl<ILicenca['motivosAlteracao']>;
  numeroLicenca: FormControl<ILicenca['numeroLicenca']>;
  numeroProtocolo: FormControl<ILicenca['numeroProtocolo']>;
  status: FormControl<ILicenca['status']>;
  dataEmissao: FormControl<ILicenca['dataEmissao']>;
  dataVencimento: FormControl<ILicenca['dataVencimento']>;
  dataLimiteRetorno: FormControl<ILicenca['dataLimiteRetorno']>;
  valorTaxa: FormControl<ILicenca['valorTaxa']>;
  apostilamento: FormControl<ILicenca['apostilamento']>;
  informacoesUteis: FormControl<ILicenca['informacoesUteis']>;
  observacoes: FormControl<ILicenca['observacoes']>;
  empresa: FormControl<ILicenca['empresa']>;
};

export type LicencaFormGroup = FormGroup<LicencaFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class LicencaFormService {
  createLicencaFormGroup(licenca: LicencaFormGroupInput = { id: null }): LicencaFormGroup {
    const licencaRawValue = {
      ...this.getFormDefaults(),
      ...licenca,
    };
    return new FormGroup<LicencaFormGroupContent>({
      id: new FormControl(
        { value: licencaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      orgao: new FormControl(licencaRawValue.orgao, {
        validators: [Validators.required],
      }),
      servico: new FormControl(licencaRawValue.servico, {
        validators: [Validators.required],
      }),
      operacao: new FormControl(licencaRawValue.operacao, {
        validators: [Validators.required],
      }),
      motivosAlteracao: new FormControl(licencaRawValue.motivosAlteracao),
      numeroLicenca: new FormControl(licencaRawValue.numeroLicenca),
      numeroProtocolo: new FormControl(licencaRawValue.numeroProtocolo),
      status: new FormControl(licencaRawValue.status, {
        validators: [Validators.required],
      }),
      dataEmissao: new FormControl(licencaRawValue.dataEmissao),
      dataVencimento: new FormControl(licencaRawValue.dataVencimento),
      dataLimiteRetorno: new FormControl(licencaRawValue.dataLimiteRetorno),
      valorTaxa: new FormControl(licencaRawValue.valorTaxa),
      apostilamento: new FormControl(licencaRawValue.apostilamento),
      informacoesUteis: new FormControl(licencaRawValue.informacoesUteis),
      observacoes: new FormControl(licencaRawValue.observacoes),
      empresa: new FormControl(licencaRawValue.empresa),
    });
  }

  getLicenca(form: LicencaFormGroup): ILicenca | NewLicenca {
    return form.getRawValue() as ILicenca | NewLicenca;
  }

  resetForm(form: LicencaFormGroup, licenca: LicencaFormGroupInput): void {
    const licencaRawValue = { ...this.getFormDefaults(), ...licenca };
    form.reset(
      {
        ...licencaRawValue,
        id: { value: licencaRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): LicencaFormDefaults {
    return {
      id: null,
    };
  }
}
