import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../role-item.test-samples';

import { RoleItemFormService } from './role-item-form.service';

describe('RoleItem Form Service', () => {
  let service: RoleItemFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RoleItemFormService);
  });

  describe('Service methods', () => {
    describe('createRoleItemFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createRoleItemFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            actionKey: expect.any(Object),
            label: expect.any(Object),
            roleGroup: expect.any(Object),
          }),
        );
      });

      it('passing IRoleItem should create a new form with FormGroup', () => {
        const formGroup = service.createRoleItemFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            actionKey: expect.any(Object),
            label: expect.any(Object),
            roleGroup: expect.any(Object),
          }),
        );
      });
    });

    describe('getRoleItem', () => {
      it('should return NewRoleItem for default RoleItem initial value', () => {
        const formGroup = service.createRoleItemFormGroup(sampleWithNewData);

        const roleItem = service.getRoleItem(formGroup) as any;

        expect(roleItem).toMatchObject(sampleWithNewData);
      });

      it('should return NewRoleItem for empty RoleItem initial value', () => {
        const formGroup = service.createRoleItemFormGroup();

        const roleItem = service.getRoleItem(formGroup) as any;

        expect(roleItem).toMatchObject({});
      });

      it('should return IRoleItem', () => {
        const formGroup = service.createRoleItemFormGroup(sampleWithRequiredData);

        const roleItem = service.getRoleItem(formGroup) as any;

        expect(roleItem).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IRoleItem should not enable id FormControl', () => {
        const formGroup = service.createRoleItemFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewRoleItem should disable id FormControl', () => {
        const formGroup = service.createRoleItemFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
