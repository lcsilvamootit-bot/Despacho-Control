import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../empresa-produto.test-samples';

import { EmpresaProdutoFormService } from './empresa-produto-form.service';

describe('EmpresaProduto Form Service', () => {
  let service: EmpresaProdutoFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmpresaProdutoFormService);
  });

  describe('Service methods', () => {
    describe('createEmpresaProdutoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createEmpresaProdutoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            cotaMaximaKgAno: expect.any(Object),
            empresa: expect.any(Object),
            produto: expect.any(Object),
          }),
        );
      });

      it('passing IEmpresaProduto should create a new form with FormGroup', () => {
        const formGroup = service.createEmpresaProdutoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            cotaMaximaKgAno: expect.any(Object),
            empresa: expect.any(Object),
            produto: expect.any(Object),
          }),
        );
      });
    });

    describe('getEmpresaProduto', () => {
      it('should return NewEmpresaProduto for default EmpresaProduto initial value', () => {
        const formGroup = service.createEmpresaProdutoFormGroup(sampleWithNewData);

        const empresaProduto = service.getEmpresaProduto(formGroup) as any;

        expect(empresaProduto).toMatchObject(sampleWithNewData);
      });

      it('should return NewEmpresaProduto for empty EmpresaProduto initial value', () => {
        const formGroup = service.createEmpresaProdutoFormGroup();

        const empresaProduto = service.getEmpresaProduto(formGroup) as any;

        expect(empresaProduto).toMatchObject({});
      });

      it('should return IEmpresaProduto', () => {
        const formGroup = service.createEmpresaProdutoFormGroup(sampleWithRequiredData);

        const empresaProduto = service.getEmpresaProduto(formGroup) as any;

        expect(empresaProduto).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IEmpresaProduto should not enable id FormControl', () => {
        const formGroup = service.createEmpresaProdutoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewEmpresaProduto should disable id FormControl', () => {
        const formGroup = service.createEmpresaProdutoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
