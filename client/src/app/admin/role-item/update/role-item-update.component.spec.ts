import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { IRoleGroup } from 'app/admin/role-group/role-group.model';
import { RoleGroupService } from 'app/admin/role-group/service/role-group.service';
import { RoleItemService } from '../service/role-item.service';
import { IRoleItem } from '../role-item.model';
import { RoleItemFormService } from './role-item-form.service';

import { RoleItemUpdateComponent } from './role-item-update.component';

describe('RoleItem Management Update Component', () => {
  let comp: RoleItemUpdateComponent;
  let fixture: ComponentFixture<RoleItemUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let roleItemFormService: RoleItemFormService;
  let roleItemService: RoleItemService;
  let roleGroupService: RoleGroupService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RoleItemUpdateComponent],
      providers: [
        provideHttpClient(),
        FormBuilder,
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    })
      .overrideTemplate(RoleItemUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(RoleItemUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    roleItemFormService = TestBed.inject(RoleItemFormService);
    roleItemService = TestBed.inject(RoleItemService);
    roleGroupService = TestBed.inject(RoleGroupService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call RoleGroup query and add missing value', () => {
      const roleItem: IRoleItem = { id: 'e74bf42c-cca3-46d4-83e2-0a2a46fa7e99' };
      const roleGroup: IRoleGroup = { id: '73dd169b-cce2-4643-bc5e-8f008cb18cc5' };
      roleItem.roleGroup = roleGroup;

      const roleGroupCollection: IRoleGroup[] = [{ id: '73dd169b-cce2-4643-bc5e-8f008cb18cc5' }];
      jest.spyOn(roleGroupService, 'query').mockReturnValue(of(new HttpResponse({ body: roleGroupCollection })));
      const additionalRoleGroups = [roleGroup];
      const expectedCollection: IRoleGroup[] = [...additionalRoleGroups, ...roleGroupCollection];
      jest.spyOn(roleGroupService, 'addRoleGroupToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ roleItem });
      comp.ngOnInit();

      expect(roleGroupService.query).toHaveBeenCalled();
      expect(roleGroupService.addRoleGroupToCollectionIfMissing).toHaveBeenCalledWith(
        roleGroupCollection,
        ...additionalRoleGroups.map(expect.objectContaining),
      );
      expect(comp.roleGroupsSharedCollection).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const roleItem: IRoleItem = { id: 'e74bf42c-cca3-46d4-83e2-0a2a46fa7e99' };
      const roleGroup: IRoleGroup = { id: '73dd169b-cce2-4643-bc5e-8f008cb18cc5' };
      roleItem.roleGroup = roleGroup;

      activatedRoute.data = of({ roleItem });
      comp.ngOnInit();

      expect(comp.roleGroupsSharedCollection).toContainEqual(roleGroup);
      expect(comp.roleItem).toEqual(roleItem);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IRoleItem>>();
      const roleItem = { id: '318f0db0-8fd6-4aa0-84b5-4b76a2fb1ee4' };
      jest.spyOn(roleItemFormService, 'getRoleItem').mockReturnValue(roleItem);
      jest.spyOn(roleItemService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ roleItem });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: roleItem }));
      saveSubject.complete();

      // THEN
      expect(roleItemFormService.getRoleItem).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(roleItemService.update).toHaveBeenCalledWith(expect.objectContaining(roleItem));
      expect(comp.isSaving).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IRoleItem>>();
      const roleItem = { id: '318f0db0-8fd6-4aa0-84b5-4b76a2fb1ee4' };
      jest.spyOn(roleItemFormService, 'getRoleItem').mockReturnValue({ id: null });
      jest.spyOn(roleItemService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ roleItem: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: roleItem }));
      saveSubject.complete();

      // THEN
      expect(roleItemFormService.getRoleItem).toHaveBeenCalled();
      expect(roleItemService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IRoleItem>>();
      const roleItem = { id: '318f0db0-8fd6-4aa0-84b5-4b76a2fb1ee4' };
      jest.spyOn(roleItemService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ roleItem });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(roleItemService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareRoleGroup', () => {
      it('should forward to roleGroupService', () => {
        const entity = { id: '73dd169b-cce2-4643-bc5e-8f008cb18cc5' };
        const entity2 = { id: '0f4095f5-19ae-4b5d-a694-a7ebba25d7b3' };
        jest.spyOn(roleGroupService, 'compareRoleGroup');
        comp.compareRoleGroup(entity, entity2);
        expect(roleGroupService.compareRoleGroup).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
