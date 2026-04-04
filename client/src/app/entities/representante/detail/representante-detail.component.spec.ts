import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';

import { RepresentanteDetailComponent } from './representante-detail.component';

describe('Representante Management Detail Component', () => {
  let comp: RepresentanteDetailComponent;
  let fixture: ComponentFixture<RepresentanteDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepresentanteDetailComponent],
      providers: [
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./representante-detail.component').then(m => m.RepresentanteDetailComponent),
              resolve: { representante: () => of({ id: '5a9f84a7-ea4d-4768-9894-8d8e48a3d30b' }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    })
      .overrideTemplate(RepresentanteDetailComponent, '')
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RepresentanteDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load representante on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', RepresentanteDetailComponent);

      // THEN
      expect(instance.representante()).toEqual(expect.objectContaining({ id: '5a9f84a7-ea4d-4768-9894-8d8e48a3d30b' }));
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
