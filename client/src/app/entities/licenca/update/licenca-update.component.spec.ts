import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { LicencaService } from '../service/licenca.service';
import { ILicenca } from '../licenca.model';
import { LicencaFormService } from './licenca-form.service';

import { LicencaUpdateComponent } from './licenca-update.component';

describe('Licenca Management Update Component', () => {
  let comp: LicencaUpdateComponent;
  let fixture: ComponentFixture<LicencaUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let licencaFormService: LicencaFormService;
  let licencaService: LicencaService;
  let empresaService: EmpresaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LicencaUpdateComponent],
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
      .overrideTemplate(LicencaUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(LicencaUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    licencaFormService = TestBed.inject(LicencaFormService);
    licencaService = TestBed.inject(LicencaService);
    empresaService = TestBed.inject(EmpresaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Empresa query and add missing value', () => {
      const licenca: ILicenca = { id: '4ace5861-91de-42f1-a36d-eee1fb195545' };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      licenca.empresa = empresa;

      const empresaCollection: IEmpresa[] = [{ id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' }];
      jest.spyOn(empresaService, 'query').mockReturnValue(of(new HttpResponse({ body: empresaCollection })));
      const additionalEmpresas = [empresa];
      const expectedCollection: IEmpresa[] = [...additionalEmpresas, ...empresaCollection];
      jest.spyOn(empresaService, 'addEmpresaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ licenca });
      comp.ngOnInit();

      expect(empresaService.query).toHaveBeenCalled();
      expect(empresaService.addEmpresaToCollectionIfMissing).toHaveBeenCalledWith(
        empresaCollection,
        ...additionalEmpresas.map(expect.objectContaining),
      );
      expect(comp.empresasSharedCollection).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const licenca: ILicenca = { id: '4ace5861-91de-42f1-a36d-eee1fb195545' };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      licenca.empresa = empresa;

      activatedRoute.data = of({ licenca });
      comp.ngOnInit();

      expect(comp.empresasSharedCollection).toContainEqual(empresa);
      expect(comp.licenca).toEqual(licenca);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ILicenca>>();
      const licenca = { id: '59b14fac-89d4-42eb-afba-00a54fbc962f' };
      jest.spyOn(licencaFormService, 'getLicenca').mockReturnValue(licenca);
      jest.spyOn(licencaService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ licenca });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: licenca }));
      saveSubject.complete();

      // THEN
      expect(licencaFormService.getLicenca).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(licencaService.update).toHaveBeenCalledWith(expect.objectContaining(licenca));
      expect(comp.isSaving).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ILicenca>>();
      const licenca = { id: '59b14fac-89d4-42eb-afba-00a54fbc962f' };
      jest.spyOn(licencaFormService, 'getLicenca').mockReturnValue({ id: null });
      jest.spyOn(licencaService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ licenca: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: licenca }));
      saveSubject.complete();

      // THEN
      expect(licencaFormService.getLicenca).toHaveBeenCalled();
      expect(licencaService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ILicenca>>();
      const licenca = { id: '59b14fac-89d4-42eb-afba-00a54fbc962f' };
      jest.spyOn(licencaService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ licenca });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(licencaService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareEmpresa', () => {
      it('should forward to empresaService', () => {
        const entity = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
        const entity2 = { id: '2c8b52f2-ed2f-466d-bb9a-8332cf1814ff' };
        jest.spyOn(empresaService, 'compareEmpresa');
        comp.compareEmpresa(entity, entity2);
        expect(empresaService.compareEmpresa).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
