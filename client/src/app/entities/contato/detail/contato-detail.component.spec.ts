import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';

import { ContatoDetailComponent } from './contato-detail.component';

describe('Contato Management Detail Component', () => {
  let comp: ContatoDetailComponent;
  let fixture: ComponentFixture<ContatoDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContatoDetailComponent],
      providers: [
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./contato-detail.component').then(m => m.ContatoDetailComponent),
              resolve: { contato: () => of({ id: 'a5a281bf-087f-4637-9ecb-90ed3a7a5fa7' }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    })
      .overrideTemplate(ContatoDetailComponent, '')
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContatoDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load contato on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', ContatoDetailComponent);

      // THEN
      expect(instance.contato()).toEqual(expect.objectContaining({ id: 'a5a281bf-087f-4637-9ecb-90ed3a7a5fa7' }));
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
