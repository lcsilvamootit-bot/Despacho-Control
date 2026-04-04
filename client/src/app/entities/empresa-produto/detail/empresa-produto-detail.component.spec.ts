import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';

import { EmpresaProdutoDetailComponent } from './empresa-produto-detail.component';

describe('EmpresaProduto Management Detail Component', () => {
  let comp: EmpresaProdutoDetailComponent;
  let fixture: ComponentFixture<EmpresaProdutoDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpresaProdutoDetailComponent],
      providers: [
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./empresa-produto-detail.component').then(m => m.EmpresaProdutoDetailComponent),
              resolve: { empresaProduto: () => of({ id: 21307 }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    })
      .overrideTemplate(EmpresaProdutoDetailComponent, '')
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmpresaProdutoDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load empresaProduto on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', EmpresaProdutoDetailComponent);

      // THEN
      expect(instance.empresaProduto()).toEqual(expect.objectContaining({ id: 21307 }));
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
