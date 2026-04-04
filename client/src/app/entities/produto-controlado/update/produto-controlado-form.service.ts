import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IProdutoControlado, NewProdutoControlado } from '../produto-controlado.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IProdutoControlado for edit and NewProdutoControladoFormGroupInput for create.
 */
type ProdutoControladoFormGroupInput = IProdutoControlado | PartialWithRequiredKeyOf<NewProdutoControlado>;

type ProdutoControladoFormDefaults = Pick<NewProdutoControlado, 'id'>;

type ProdutoControladoFormGroupContent = {
  id: FormControl<IProdutoControlado['id'] | NewProdutoControlado['id']>;
  ncm: FormControl<IProdutoControlado['ncm']>;
  nomeQuimico: FormControl<IProdutoControlado['nomeQuimico']>;
  onuCode: FormControl<IProdutoControlado['onuCode']>;
  grauPericulosidade: FormControl<IProdutoControlado['grauPericulosidade']>;
};

export type ProdutoControladoFormGroup = FormGroup<ProdutoControladoFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class ProdutoControladoFormService {
  createProdutoControladoFormGroup(produtoControlado: ProdutoControladoFormGroupInput = { id: null }): ProdutoControladoFormGroup {
    const produtoControladoRawValue = {
      ...this.getFormDefaults(),
      ...produtoControlado,
    };
    return new FormGroup<ProdutoControladoFormGroupContent>({
      id: new FormControl(
        { value: produtoControladoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      ncm: new FormControl(produtoControladoRawValue.ncm, {
        validators: [Validators.required],
      }),
      nomeQuimico: new FormControl(produtoControladoRawValue.nomeQuimico, {
        validators: [Validators.required],
      }),
      onuCode: new FormControl(produtoControladoRawValue.onuCode),
      grauPericulosidade: new FormControl(produtoControladoRawValue.grauPericulosidade),
    });
  }

  getProdutoControlado(form: ProdutoControladoFormGroup): IProdutoControlado | NewProdutoControlado {
    return form.getRawValue() as IProdutoControlado | NewProdutoControlado;
  }

  resetForm(form: ProdutoControladoFormGroup, produtoControlado: ProdutoControladoFormGroupInput): void {
    const produtoControladoRawValue = { ...this.getFormDefaults(), ...produtoControlado };
    form.reset(
      {
        ...produtoControladoRawValue,
        id: { value: produtoControladoRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): ProdutoControladoFormDefaults {
    return {
      id: null,
    };
  }
}
