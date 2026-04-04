import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';

import { RoleGroupDetailComponent } from './role-group-detail.component';

describe('RoleGroup Management Detail Component', () => {
  let comp: RoleGroupDetailComponent;
  let fixture: ComponentFixture<RoleGroupDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoleGroupDetailComponent],
      providers: [
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./role-group-detail.component').then(m => m.RoleGroupDetailComponent),
              resolve: { roleGroup: () => of({ id: '73dd169b-cce2-4643-bc5e-8f008cb18cc5' }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    })
      .overrideTemplate(RoleGroupDetailComponent, '')
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoleGroupDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load roleGroup on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', RoleGroupDetailComponent);

      // THEN
      expect(instance.roleGroup()).toEqual(expect.objectContaining({ id: '73dd169b-cce2-4643-bc5e-8f008cb18cc5' }));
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
