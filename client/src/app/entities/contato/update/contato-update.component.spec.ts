import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { ContatoService } from '../service/contato.service';
import { IContato } from '../contato.model';
import { ContatoFormService } from './contato-form.service';

import { ContatoUpdateComponent } from './contato-update.component';

describe('Contato Management Update Component', () => {
  let comp: ContatoUpdateComponent;
  let fixture: ComponentFixture<ContatoUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let contatoFormService: ContatoFormService;
  let contatoService: ContatoService;
  let empresaService: EmpresaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ContatoUpdateComponent],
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
      .overrideTemplate(ContatoUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(ContatoUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    contatoFormService = TestBed.inject(ContatoFormService);
    contatoService = TestBed.inject(ContatoService);
    empresaService = TestBed.inject(EmpresaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Empresa query and add missing value', () => {
      const contato: IContato = { id: 'b9075c7a-5268-4cb6-982c-5a12f468d338' };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      contato.empresa = empresa;

      const empresaCollection: IEmpresa[] = [{ id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' }];
      jest.spyOn(empresaService, 'query').mockReturnValue(of(new HttpResponse({ body: empresaCollection })));
      const additionalEmpresas = [empresa];
      const expectedCollection: IEmpresa[] = [...additionalEmpresas, ...empresaCollection];
      jest.spyOn(empresaService, 'addEmpresaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ contato });
      comp.ngOnInit();

      expect(empresaService.query).toHaveBeenCalled();
      expect(empresaService.addEmpresaToCollectionIfMissing).toHaveBeenCalledWith(
        empresaCollection,
        ...additionalEmpresas.map(expect.objectContaining),
      );
      expect(comp.empresasSharedCollection).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const contato: IContato = { id: 'b9075c7a-5268-4cb6-982c-5a12f468d338' };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      contato.empresa = empresa;

      activatedRoute.data = of({ contato });
      comp.ngOnInit();

      expect(comp.empresasSharedCollection).toContainEqual(empresa);
      expect(comp.contato).toEqual(contato);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IContato>>();
      const contato = { id: 'a5a281bf-087f-4637-9ecb-90ed3a7a5fa7' };
      jest.spyOn(contatoFormService, 'getContato').mockReturnValue(contato);
      jest.spyOn(contatoService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ contato });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: contato }));
      saveSubject.complete();

      // THEN
      expect(contatoFormService.getContato).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(contatoService.update).toHaveBeenCalledWith(expect.objectContaining(contato));
      expect(comp.isSaving).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IContato>>();
      const contato = { id: 'a5a281bf-087f-4637-9ecb-90ed3a7a5fa7' };
      jest.spyOn(contatoFormService, 'getContato').mockReturnValue({ id: null });
      jest.spyOn(contatoService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ contato: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: contato }));
      saveSubject.complete();

      // THEN
      expect(contatoFormService.getContato).toHaveBeenCalled();
      expect(contatoService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IContato>>();
      const contato = { id: 'a5a281bf-087f-4637-9ecb-90ed3a7a5fa7' };
      jest.spyOn(contatoService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ contato });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(contatoService.update).toHaveBeenCalled();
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
