import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { ProdutoControladoService } from '../service/produto-controlado.service';
import { IProdutoControlado } from '../produto-controlado.model';
import { ProdutoControladoFormService } from './produto-controlado-form.service';

import { ProdutoControladoUpdateComponent } from './produto-controlado-update.component';

describe('ProdutoControlado Management Update Component', () => {
  let comp: ProdutoControladoUpdateComponent;
  let fixture: ComponentFixture<ProdutoControladoUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let produtoControladoFormService: ProdutoControladoFormService;
  let produtoControladoService: ProdutoControladoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProdutoControladoUpdateComponent],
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
      .overrideTemplate(ProdutoControladoUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(ProdutoControladoUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    produtoControladoFormService = TestBed.inject(ProdutoControladoFormService);
    produtoControladoService = TestBed.inject(ProdutoControladoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const produtoControlado: IProdutoControlado = { id: '8414b1ce-f7f7-4a45-a5c7-2b19f5f495fa' };

      activatedRoute.data = of({ produtoControlado });
      comp.ngOnInit();

      expect(comp.produtoControlado).toEqual(produtoControlado);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IProdutoControlado>>();
      const produtoControlado = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };
      jest.spyOn(produtoControladoFormService, 'getProdutoControlado').mockReturnValue(produtoControlado);
      jest.spyOn(produtoControladoService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ produtoControlado });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: produtoControlado }));
      saveSubject.complete();

      // THEN
      expect(produtoControladoFormService.getProdutoControlado).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(produtoControladoService.update).toHaveBeenCalledWith(expect.objectContaining(produtoControlado));
      expect(comp.isSaving).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IProdutoControlado>>();
      const produtoControlado = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };
      jest.spyOn(produtoControladoFormService, 'getProdutoControlado').mockReturnValue({ id: null });
      jest.spyOn(produtoControladoService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ produtoControlado: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: produtoControlado }));
      saveSubject.complete();

      // THEN
      expect(produtoControladoFormService.getProdutoControlado).toHaveBeenCalled();
      expect(produtoControladoService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IProdutoControlado>>();
      const produtoControlado = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };
      jest.spyOn(produtoControladoService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ produtoControlado });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(produtoControladoService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
