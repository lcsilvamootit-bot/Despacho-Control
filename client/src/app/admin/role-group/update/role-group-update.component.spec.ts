import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { RoleGroupService } from '../service/role-group.service';
import { IRoleGroup } from '../role-group.model';
import { RoleGroupFormService } from './role-group-form.service';

import { RoleGroupUpdateComponent } from './role-group-update.component';

describe('RoleGroup Management Update Component', () => {
  let comp: RoleGroupUpdateComponent;
  let fixture: ComponentFixture<RoleGroupUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let roleGroupFormService: RoleGroupFormService;
  let roleGroupService: RoleGroupService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RoleGroupUpdateComponent],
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
      .overrideTemplate(RoleGroupUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(RoleGroupUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    roleGroupFormService = TestBed.inject(RoleGroupFormService);
    roleGroupService = TestBed.inject(RoleGroupService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const roleGroup: IRoleGroup = { id: '0f4095f5-19ae-4b5d-a694-a7ebba25d7b3' };

      activatedRoute.data = of({ roleGroup });
      comp.ngOnInit();

      expect(comp.roleGroup).toEqual(roleGroup);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IRoleGroup>>();
      const roleGroup = { id: '73dd169b-cce2-4643-bc5e-8f008cb18cc5' };
      jest.spyOn(roleGroupFormService, 'getRoleGroup').mockReturnValue(roleGroup);
      jest.spyOn(roleGroupService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ roleGroup });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: roleGroup }));
      saveSubject.complete();

      // THEN
      expect(roleGroupFormService.getRoleGroup).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(roleGroupService.update).toHaveBeenCalledWith(expect.objectContaining(roleGroup));
      expect(comp.isSaving).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IRoleGroup>>();
      const roleGroup = { id: '73dd169b-cce2-4643-bc5e-8f008cb18cc5' };
      jest.spyOn(roleGroupFormService, 'getRoleGroup').mockReturnValue({ id: null });
      jest.spyOn(roleGroupService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ roleGroup: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: roleGroup }));
      saveSubject.complete();

      // THEN
      expect(roleGroupFormService.getRoleGroup).toHaveBeenCalled();
      expect(roleGroupService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IRoleGroup>>();
      const roleGroup = { id: '73dd169b-cce2-4643-bc5e-8f008cb18cc5' };
      jest.spyOn(roleGroupService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ roleGroup });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(roleGroupService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
