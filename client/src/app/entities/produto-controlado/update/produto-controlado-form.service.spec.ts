import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../produto-controlado.test-samples';

import { ProdutoControladoFormService } from './produto-controlado-form.service';

describe('ProdutoControlado Form Service', () => {
  let service: ProdutoControladoFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProdutoControladoFormService);
  });

  describe('Service methods', () => {
    describe('createProdutoControladoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createProdutoControladoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            ncm: expect.any(Object),
            nomeQuimico: expect.any(Object),
            onuCode: expect.any(Object),
            grauPericulosidade: expect.any(Object),
          }),
        );
      });

      it('passing IProdutoControlado should create a new form with FormGroup', () => {
        const formGroup = service.createProdutoControladoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            ncm: expect.any(Object),
            nomeQuimico: expect.any(Object),
            onuCode: expect.any(Object),
            grauPericulosidade: expect.any(Object),
          }),
        );
      });
    });

    describe('getProdutoControlado', () => {
      it('should return NewProdutoControlado for default ProdutoControlado initial value', () => {
        const formGroup = service.createProdutoControladoFormGroup(sampleWithNewData);

        const produtoControlado = service.getProdutoControlado(formGroup) as any;

        expect(produtoControlado).toMatchObject(sampleWithNewData);
      });

      it('should return NewProdutoControlado for empty ProdutoControlado initial value', () => {
        const formGroup = service.createProdutoControladoFormGroup();

        const produtoControlado = service.getProdutoControlado(formGroup) as any;

        expect(produtoControlado).toMatchObject({});
      });

      it('should return IProdutoControlado', () => {
        const formGroup = service.createProdutoControladoFormGroup(sampleWithRequiredData);

        const produtoControlado = service.getProdutoControlado(formGroup) as any;

        expect(produtoControlado).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IProdutoControlado should not enable id FormControl', () => {
        const formGroup = service.createProdutoControladoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewProdutoControlado should disable id FormControl', () => {
        const formGroup = service.createProdutoControladoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
