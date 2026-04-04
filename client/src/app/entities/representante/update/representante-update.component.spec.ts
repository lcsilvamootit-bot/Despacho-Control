import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { RepresentanteService } from '../service/representante.service';
import { IRepresentante } from '../representante.model';
import { RepresentanteFormService } from './representante-form.service';

import { RepresentanteUpdateComponent } from './representante-update.component';

describe('Representante Management Update Component', () => {
  let comp: RepresentanteUpdateComponent;
  let fixture: ComponentFixture<RepresentanteUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let representanteFormService: RepresentanteFormService;
  let representanteService: RepresentanteService;
  let empresaService: EmpresaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RepresentanteUpdateComponent],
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
      .overrideTemplate(RepresentanteUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(RepresentanteUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    representanteFormService = TestBed.inject(RepresentanteFormService);
    representanteService = TestBed.inject(RepresentanteService);
    empresaService = TestBed.inject(EmpresaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Empresa query and add missing value', () => {
      const representante: IRepresentante = { id: '18f2488f-6856-4127-a0b1-ef3e25b2aeac' };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      representante.empresa = empresa;

      const empresaCollection: IEmpresa[] = [{ id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' }];
      jest.spyOn(empresaService, 'query').mockReturnValue(of(new HttpResponse({ body: empresaCollection })));
      const additionalEmpresas = [empresa];
      const expectedCollection: IEmpresa[] = [...additionalEmpresas, ...empresaCollection];
      jest.spyOn(empresaService, 'addEmpresaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ representante });
      comp.ngOnInit();

      expect(empresaService.query).toHaveBeenCalled();
      expect(empresaService.addEmpresaToCollectionIfMissing).toHaveBeenCalledWith(
        empresaCollection,
        ...additionalEmpresas.map(expect.objectContaining),
      );
      expect(comp.empresasSharedCollection).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const representante: IRepresentante = { id: '18f2488f-6856-4127-a0b1-ef3e25b2aeac' };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      representante.empresa = empresa;

      activatedRoute.data = of({ representante });
      comp.ngOnInit();

      expect(comp.empresasSharedCollection).toContainEqual(empresa);
      expect(comp.representante).toEqual(representante);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IRepresentante>>();
      const representante = { id: '5a9f84a7-ea4d-4768-9894-8d8e48a3d30b' };
      jest.spyOn(representanteFormService, 'getRepresentante').mockReturnValue(representante);
      jest.spyOn(representanteService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ representante });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: representante }));
      saveSubject.complete();

      // THEN
      expect(representanteFormService.getRepresentante).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(representanteService.update).toHaveBeenCalledWith(expect.objectContaining(representante));
      expect(comp.isSaving).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IRepresentante>>();
      const representante = { id: '5a9f84a7-ea4d-4768-9894-8d8e48a3d30b' };
      jest.spyOn(representanteFormService, 'getRepresentante').mockReturnValue({ id: null });
      jest.spyOn(representanteService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ representante: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: representante }));
      saveSubject.complete();

      // THEN
      expect(representanteFormService.getRepresentante).toHaveBeenCalled();
      expect(representanteService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IRepresentante>>();
      const representante = { id: '5a9f84a7-ea4d-4768-9894-8d8e48a3d30b' };
      jest.spyOn(representanteService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ representante });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(representanteService.update).toHaveBeenCalled();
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
