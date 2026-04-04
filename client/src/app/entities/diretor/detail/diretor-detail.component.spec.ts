import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';

import { DiretorDetailComponent } from './diretor-detail.component';

describe('Diretor Management Detail Component', () => {
  let comp: DiretorDetailComponent;
  let fixture: ComponentFixture<DiretorDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiretorDetailComponent],
      providers: [
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./diretor-detail.component').then(m => m.DiretorDetailComponent),
              resolve: { diretor: () => of({ id: 'e1d58b29-076d-49a7-94d8-1f693093d8b0' }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    })
      .overrideTemplate(DiretorDetailComponent, '')
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DiretorDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load diretor on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', DiretorDetailComponent);

      // THEN
      expect(instance.diretor()).toEqual(expect.objectContaining({ id: 'e1d58b29-076d-49a7-94d8-1f693093d8b0' }));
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
