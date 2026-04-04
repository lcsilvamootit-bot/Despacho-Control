import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../diretor.test-samples';

import { DiretorFormService } from './diretor-form.service';

describe('Diretor Form Service', () => {
  let service: DiretorFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DiretorFormService);
  });

  describe('Service methods', () => {
    describe('createDiretorFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createDiretorFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nomeCompleto: expect.any(Object),
            cpf: expect.any(Object),
            rg: expect.any(Object),
            cargo: expect.any(Object),
            profissao: expect.any(Object),
            isAssinantePrincipal: expect.any(Object),
            empresa: expect.any(Object),
          }),
        );
      });

      it('passing IDiretor should create a new form with FormGroup', () => {
        const formGroup = service.createDiretorFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nomeCompleto: expect.any(Object),
            cpf: expect.any(Object),
            rg: expect.any(Object),
            cargo: expect.any(Object),
            profissao: expect.any(Object),
            isAssinantePrincipal: expect.any(Object),
            empresa: expect.any(Object),
          }),
        );
      });
    });

    describe('getDiretor', () => {
      it('should return NewDiretor for default Diretor initial value', () => {
        const formGroup = service.createDiretorFormGroup(sampleWithNewData);

        const diretor = service.getDiretor(formGroup) as any;

        expect(diretor).toMatchObject(sampleWithNewData);
      });

      it('should return NewDiretor for empty Diretor initial value', () => {
        const formGroup = service.createDiretorFormGroup();

        const diretor = service.getDiretor(formGroup) as any;

        expect(diretor).toMatchObject({});
      });

      it('should return IDiretor', () => {
        const formGroup = service.createDiretorFormGroup(sampleWithRequiredData);

        const diretor = service.getDiretor(formGroup) as any;

        expect(diretor).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IDiretor should not enable id FormControl', () => {
        const formGroup = service.createDiretorFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewDiretor should disable id FormControl', () => {
        const formGroup = service.createDiretorFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
