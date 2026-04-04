import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../representante.test-samples';

import { RepresentanteFormService } from './representante-form.service';

describe('Representante Form Service', () => {
  let service: RepresentanteFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RepresentanteFormService);
  });

  describe('Service methods', () => {
    describe('createRepresentanteFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createRepresentanteFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            telefone: expect.any(Object),
            empresa: expect.any(Object),
          }),
        );
      });

      it('passing IRepresentante should create a new form with FormGroup', () => {
        const formGroup = service.createRepresentanteFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nome: expect.any(Object),
            telefone: expect.any(Object),
            empresa: expect.any(Object),
          }),
        );
      });
    });

    describe('getRepresentante', () => {
      it('should return NewRepresentante for default Representante initial value', () => {
        const formGroup = service.createRepresentanteFormGroup(sampleWithNewData);

        const representante = service.getRepresentante(formGroup) as any;

        expect(representante).toMatchObject(sampleWithNewData);
      });

      it('should return NewRepresentante for empty Representante initial value', () => {
        const formGroup = service.createRepresentanteFormGroup();

        const representante = service.getRepresentante(formGroup) as any;

        expect(representante).toMatchObject({});
      });

      it('should return IRepresentante', () => {
        const formGroup = service.createRepresentanteFormGroup(sampleWithRequiredData);

        const representante = service.getRepresentante(formGroup) as any;

        expect(representante).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IRepresentante should not enable id FormControl', () => {
        const formGroup = service.createRepresentanteFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewRepresentante should disable id FormControl', () => {
        const formGroup = service.createRepresentanteFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
