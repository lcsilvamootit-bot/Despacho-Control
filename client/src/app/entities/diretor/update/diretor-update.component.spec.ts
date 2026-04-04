import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { DiretorService } from '../service/diretor.service';
import { IDiretor } from '../diretor.model';
import { DiretorFormService } from './diretor-form.service';

import { DiretorUpdateComponent } from './diretor-update.component';

describe('Diretor Management Update Component', () => {
  let comp: DiretorUpdateComponent;
  let fixture: ComponentFixture<DiretorUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let diretorFormService: DiretorFormService;
  let diretorService: DiretorService;
  let empresaService: EmpresaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DiretorUpdateComponent],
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
      .overrideTemplate(DiretorUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(DiretorUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    diretorFormService = TestBed.inject(DiretorFormService);
    diretorService = TestBed.inject(DiretorService);
    empresaService = TestBed.inject(EmpresaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Empresa query and add missing value', () => {
      const diretor: IDiretor = { id: '63b47964-5ef0-4ee5-b44c-711fb0373ae3' };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      diretor.empresa = empresa;

      const empresaCollection: IEmpresa[] = [{ id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' }];
      jest.spyOn(empresaService, 'query').mockReturnValue(of(new HttpResponse({ body: empresaCollection })));
      const additionalEmpresas = [empresa];
      const expectedCollection: IEmpresa[] = [...additionalEmpresas, ...empresaCollection];
      jest.spyOn(empresaService, 'addEmpresaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ diretor });
      comp.ngOnInit();

      expect(empresaService.query).toHaveBeenCalled();
      expect(empresaService.addEmpresaToCollectionIfMissing).toHaveBeenCalledWith(
        empresaCollection,
        ...additionalEmpresas.map(expect.objectContaining),
      );
      expect(comp.empresasSharedCollection).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const diretor: IDiretor = { id: '63b47964-5ef0-4ee5-b44c-711fb0373ae3' };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      diretor.empresa = empresa;

      activatedRoute.data = of({ diretor });
      comp.ngOnInit();

      expect(comp.empresasSharedCollection).toContainEqual(empresa);
      expect(comp.diretor).toEqual(diretor);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IDiretor>>();
      const diretor = { id: 'e1d58b29-076d-49a7-94d8-1f693093d8b0' };
      jest.spyOn(diretorFormService, 'getDiretor').mockReturnValue(diretor);
      jest.spyOn(diretorService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ diretor });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: diretor }));
      saveSubject.complete();

      // THEN
      expect(diretorFormService.getDiretor).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(diretorService.update).toHaveBeenCalledWith(expect.objectContaining(diretor));
      expect(comp.isSaving).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IDiretor>>();
      const diretor = { id: 'e1d58b29-076d-49a7-94d8-1f693093d8b0' };
      jest.spyOn(diretorFormService, 'getDiretor').mockReturnValue({ id: null });
      jest.spyOn(diretorService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ diretor: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: diretor }));
      saveSubject.complete();

      // THEN
      expect(diretorFormService.getDiretor).toHaveBeenCalled();
      expect(diretorService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IDiretor>>();
      const diretor = { id: 'e1d58b29-076d-49a7-94d8-1f693093d8b0' };
      jest.spyOn(diretorService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ diretor });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(diretorService.update).toHaveBeenCalled();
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
