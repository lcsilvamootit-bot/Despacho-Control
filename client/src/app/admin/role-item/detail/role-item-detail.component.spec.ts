import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';

import { RoleItemDetailComponent } from './role-item-detail.component';

describe('RoleItem Management Detail Component', () => {
  let comp: RoleItemDetailComponent;
  let fixture: ComponentFixture<RoleItemDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoleItemDetailComponent],
      providers: [
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./role-item-detail.component').then(m => m.RoleItemDetailComponent),
              resolve: { roleItem: () => of({ id: '318f0db0-8fd6-4aa0-84b5-4b76a2fb1ee4' }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    })
      .overrideTemplate(RoleItemDetailComponent, '')
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoleItemDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load roleItem on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', RoleItemDetailComponent);

      // THEN
      expect(instance.roleItem()).toEqual(expect.objectContaining({ id: '318f0db0-8fd6-4aa0-84b5-4b76a2fb1ee4' }));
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
