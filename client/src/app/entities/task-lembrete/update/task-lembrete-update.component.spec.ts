import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { IUser } from 'app/entities/user/user.model';
import { UserService } from 'app/entities/user/service/user.service';
import { TaskLembreteService } from '../service/task-lembrete.service';
import { ITaskLembrete } from '../task-lembrete.model';
import { TaskLembreteFormService } from './task-lembrete-form.service';

import { TaskLembreteUpdateComponent } from './task-lembrete-update.component';

describe('TaskLembrete Management Update Component', () => {
  let comp: TaskLembreteUpdateComponent;
  let fixture: ComponentFixture<TaskLembreteUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let taskLembreteFormService: TaskLembreteFormService;
  let taskLembreteService: TaskLembreteService;
  let userService: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TaskLembreteUpdateComponent],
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
      .overrideTemplate(TaskLembreteUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TaskLembreteUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    taskLembreteFormService = TestBed.inject(TaskLembreteFormService);
    taskLembreteService = TestBed.inject(TaskLembreteService);
    userService = TestBed.inject(UserService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call User query and add missing value', () => {
      const taskLembrete: ITaskLembrete = { id: 'f1ef88ad-bbc4-45d3-b5fc-0b382ecf615c' };
      const assignedTo: IUser = { id: 3944 };
      taskLembrete.assignedTo = assignedTo;

      const userCollection: IUser[] = [{ id: 3944 }];
      jest.spyOn(userService, 'query').mockReturnValue(of(new HttpResponse({ body: userCollection })));
      const additionalUsers = [assignedTo];
      const expectedCollection: IUser[] = [...additionalUsers, ...userCollection];
      jest.spyOn(userService, 'addUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ taskLembrete });
      comp.ngOnInit();

      expect(userService.query).toHaveBeenCalled();
      expect(userService.addUserToCollectionIfMissing).toHaveBeenCalledWith(
        userCollection,
        ...additionalUsers.map(expect.objectContaining),
      );
      expect(comp.usersSharedCollection).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const taskLembrete: ITaskLembrete = { id: 'f1ef88ad-bbc4-45d3-b5fc-0b382ecf615c' };
      const assignedTo: IUser = { id: 3944 };
      taskLembrete.assignedTo = assignedTo;

      activatedRoute.data = of({ taskLembrete });
      comp.ngOnInit();

      expect(comp.usersSharedCollection).toContainEqual(assignedTo);
      expect(comp.taskLembrete).toEqual(taskLembrete);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ITaskLembrete>>();
      const taskLembrete = { id: '9b905819-d40f-490f-9e46-7e3cd3386d7c' };
      jest.spyOn(taskLembreteFormService, 'getTaskLembrete').mockReturnValue(taskLembrete);
      jest.spyOn(taskLembreteService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ taskLembrete });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: taskLembrete }));
      saveSubject.complete();

      // THEN
      expect(taskLembreteFormService.getTaskLembrete).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(taskLembreteService.update).toHaveBeenCalledWith(expect.objectContaining(taskLembrete));
      expect(comp.isSaving).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ITaskLembrete>>();
      const taskLembrete = { id: '9b905819-d40f-490f-9e46-7e3cd3386d7c' };
      jest.spyOn(taskLembreteFormService, 'getTaskLembrete').mockReturnValue({ id: null });
      jest.spyOn(taskLembreteService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ taskLembrete: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: taskLembrete }));
      saveSubject.complete();

      // THEN
      expect(taskLembreteFormService.getTaskLembrete).toHaveBeenCalled();
      expect(taskLembreteService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ITaskLembrete>>();
      const taskLembrete = { id: '9b905819-d40f-490f-9e46-7e3cd3386d7c' };
      jest.spyOn(taskLembreteService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ taskLembrete });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(taskLembreteService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareUser', () => {
      it('should forward to userService', () => {
        const entity = { id: 3944 };
        const entity2 = { id: 6275 };
        jest.spyOn(userService, 'compareUser');
        comp.compareUser(entity, entity2);
        expect(userService.compareUser).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
