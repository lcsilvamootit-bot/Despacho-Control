import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { IEmpresa } from 'app/entities/empresa/empresa.model';
import { EmpresaService } from 'app/entities/empresa/service/empresa.service';
import { IProdutoControlado } from 'app/entities/produto-controlado/produto-controlado.model';
import { ProdutoControladoService } from 'app/entities/produto-controlado/service/produto-controlado.service';
import { IEmpresaProduto } from '../empresa-produto.model';
import { EmpresaProdutoService } from '../service/empresa-produto.service';
import { EmpresaProdutoFormService } from './empresa-produto-form.service';

import { EmpresaProdutoUpdateComponent } from './empresa-produto-update.component';

describe('EmpresaProduto Management Update Component', () => {
  let comp: EmpresaProdutoUpdateComponent;
  let fixture: ComponentFixture<EmpresaProdutoUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let empresaProdutoFormService: EmpresaProdutoFormService;
  let empresaProdutoService: EmpresaProdutoService;
  let empresaService: EmpresaService;
  let produtoControladoService: ProdutoControladoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [EmpresaProdutoUpdateComponent],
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
      .overrideTemplate(EmpresaProdutoUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(EmpresaProdutoUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    empresaProdutoFormService = TestBed.inject(EmpresaProdutoFormService);
    empresaProdutoService = TestBed.inject(EmpresaProdutoService);
    empresaService = TestBed.inject(EmpresaService);
    produtoControladoService = TestBed.inject(ProdutoControladoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Empresa query and add missing value', () => {
      const empresaProduto: IEmpresaProduto = { id: 31731 };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      empresaProduto.empresa = empresa;

      const empresaCollection: IEmpresa[] = [{ id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' }];
      jest.spyOn(empresaService, 'query').mockReturnValue(of(new HttpResponse({ body: empresaCollection })));
      const additionalEmpresas = [empresa];
      const expectedCollection: IEmpresa[] = [...additionalEmpresas, ...empresaCollection];
      jest.spyOn(empresaService, 'addEmpresaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ empresaProduto });
      comp.ngOnInit();

      expect(empresaService.query).toHaveBeenCalled();
      expect(empresaService.addEmpresaToCollectionIfMissing).toHaveBeenCalledWith(
        empresaCollection,
        ...additionalEmpresas.map(expect.objectContaining),
      );
      expect(comp.empresasSharedCollection).toEqual(expectedCollection);
    });

    it('should call ProdutoControlado query and add missing value', () => {
      const empresaProduto: IEmpresaProduto = { id: 31731 };
      const produto: IProdutoControlado = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };
      empresaProduto.produto = produto;

      const produtoControladoCollection: IProdutoControlado[] = [{ id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' }];
      jest.spyOn(produtoControladoService, 'query').mockReturnValue(of(new HttpResponse({ body: produtoControladoCollection })));
      const additionalProdutoControlados = [produto];
      const expectedCollection: IProdutoControlado[] = [...additionalProdutoControlados, ...produtoControladoCollection];
      jest.spyOn(produtoControladoService, 'addProdutoControladoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ empresaProduto });
      comp.ngOnInit();

      expect(produtoControladoService.query).toHaveBeenCalled();
      expect(produtoControladoService.addProdutoControladoToCollectionIfMissing).toHaveBeenCalledWith(
        produtoControladoCollection,
        ...additionalProdutoControlados.map(expect.objectContaining),
      );
      expect(comp.produtoControladosSharedCollection).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const empresaProduto: IEmpresaProduto = { id: 31731 };
      const empresa: IEmpresa = { id: '6831170c-81ca-436a-8c3a-4a76e0b680d4' };
      empresaProduto.empresa = empresa;
      const produto: IProdutoControlado = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };
      empresaProduto.produto = produto;

      activatedRoute.data = of({ empresaProduto });
      comp.ngOnInit();

      expect(comp.empresasSharedCollection).toContainEqual(empresa);
      expect(comp.produtoControladosSharedCollection).toContainEqual(produto);
      expect(comp.empresaProduto).toEqual(empresaProduto);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IEmpresaProduto>>();
      const empresaProduto = { id: 21307 };
      jest.spyOn(empresaProdutoFormService, 'getEmpresaProduto').mockReturnValue(empresaProduto);
      jest.spyOn(empresaProdutoService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ empresaProduto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: empresaProduto }));
      saveSubject.complete();

      // THEN
      expect(empresaProdutoFormService.getEmpresaProduto).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(empresaProdutoService.update).toHaveBeenCalledWith(expect.objectContaining(empresaProduto));
      expect(comp.isSaving).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IEmpresaProduto>>();
      const empresaProduto = { id: 21307 };
      jest.spyOn(empresaProdutoFormService, 'getEmpresaProduto').mockReturnValue({ id: null });
      jest.spyOn(empresaProdutoService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ empresaProduto: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: empresaProduto }));
      saveSubject.complete();

      // THEN
      expect(empresaProdutoFormService.getEmpresaProduto).toHaveBeenCalled();
      expect(empresaProdutoService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IEmpresaProduto>>();
      const empresaProduto = { id: 21307 };
      jest.spyOn(empresaProdutoService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ empresaProduto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(empresaProdutoService.update).toHaveBeenCalled();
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

    describe('compareProdutoControlado', () => {
      it('should forward to produtoControladoService', () => {
        const entity = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };
        const entity2 = { id: '8414b1ce-f7f7-4a45-a5c7-2b19f5f495fa' };
        jest.spyOn(produtoControladoService, 'compareProdutoControlado');
        comp.compareProdutoControlado(entity, entity2);
        expect(produtoControladoService.compareProdutoControlado).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
