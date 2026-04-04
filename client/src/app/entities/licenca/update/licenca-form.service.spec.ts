import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../licenca.test-samples';

import { LicencaFormService } from './licenca-form.service';

describe('Licenca Form Service', () => {
  let service: LicencaFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LicencaFormService);
  });

  describe('Service methods', () => {
    describe('createLicencaFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createLicencaFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            orgao: expect.any(Object),
            servico: expect.any(Object),
            operacao: expect.any(Object),
            motivosAlteracao: expect.any(Object),
            numeroLicenca: expect.any(Object),
            numeroProtocolo: expect.any(Object),
            status: expect.any(Object),
            dataEmissao: expect.any(Object),
            dataVencimento: expect.any(Object),
            dataLimiteRetorno: expect.any(Object),
            valorTaxa: expect.any(Object),
            apostilamento: expect.any(Object),
            informacoesUteis: expect.any(Object),
            observacoes: expect.any(Object),
            empresa: expect.any(Object),
          }),
        );
      });

      it('passing ILicenca should create a new form with FormGroup', () => {
        const formGroup = service.createLicencaFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            orgao: expect.any(Object),
            servico: expect.any(Object),
            operacao: expect.any(Object),
            motivosAlteracao: expect.any(Object),
            numeroLicenca: expect.any(Object),
            numeroProtocolo: expect.any(Object),
            status: expect.any(Object),
            dataEmissao: expect.any(Object),
            dataVencimento: expect.any(Object),
            dataLimiteRetorno: expect.any(Object),
            valorTaxa: expect.any(Object),
            apostilamento: expect.any(Object),
            informacoesUteis: expect.any(Object),
            observacoes: expect.any(Object),
            empresa: expect.any(Object),
          }),
        );
      });
    });

    describe('getLicenca', () => {
      it('should return NewLicenca for default Licenca initial value', () => {
        const formGroup = service.createLicencaFormGroup(sampleWithNewData);

        const licenca = service.getLicenca(formGroup) as any;

        expect(licenca).toMatchObject(sampleWithNewData);
      });

      it('should return NewLicenca for empty Licenca initial value', () => {
        const formGroup = service.createLicencaFormGroup();

        const licenca = service.getLicenca(formGroup) as any;

        expect(licenca).toMatchObject({});
      });

      it('should return ILicenca', () => {
        const formGroup = service.createLicencaFormGroup(sampleWithRequiredData);

        const licenca = service.getLicenca(formGroup) as any;

        expect(licenca).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ILicenca should not enable id FormControl', () => {
        const formGroup = service.createLicencaFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewLicenca should disable id FormControl', () => {
        const formGroup = service.createLicencaFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
