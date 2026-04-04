import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';

import { ProdutoControladoDetailComponent } from './produto-controlado-detail.component';

describe('ProdutoControlado Management Detail Component', () => {
  let comp: ProdutoControladoDetailComponent;
  let fixture: ComponentFixture<ProdutoControladoDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdutoControladoDetailComponent],
      providers: [
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./produto-controlado-detail.component').then(m => m.ProdutoControladoDetailComponent),
              resolve: { produtoControlado: () => of({ id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    })
      .overrideTemplate(ProdutoControladoDetailComponent, '')
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProdutoControladoDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load produtoControlado on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', ProdutoControladoDetailComponent);

      // THEN
      expect(instance.produtoControlado()).toEqual(expect.objectContaining({ id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' }));
    });
  });

  describe('PreviousState', () => {
    it('should navigate to previous state', () => {
      jest.spyOn(window.history, 'back');
      comp.previousState();
      expect(window.history.back).toHaveBeenCalled();
    });
  });
});
