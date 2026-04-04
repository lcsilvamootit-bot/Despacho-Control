import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../task-lembrete.test-samples';

import { TaskLembreteFormService } from './task-lembrete-form.service';

describe('TaskLembrete Form Service', () => {
  let service: TaskLembreteFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskLembreteFormService);
  });

  describe('Service methods', () => {
    describe('createTaskLembreteFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createTaskLembreteFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            titulo: expect.any(Object),
            descricao: expect.any(Object),
            dueDate: expect.any(Object),
            status: expect.any(Object),
            assignedTo: expect.any(Object),
          }),
        );
      });

      it('passing ITaskLembrete should create a new form with FormGroup', () => {
        const formGroup = service.createTaskLembreteFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            titulo: expect.any(Object),
            descricao: expect.any(Object),
            dueDate: expect.any(Object),
            status: expect.any(Object),
            assignedTo: expect.any(Object),
          }),
        );
      });
    });

    describe('getTaskLembrete', () => {
      it('should return NewTaskLembrete for default TaskLembrete initial value', () => {
        const formGroup = service.createTaskLembreteFormGroup(sampleWithNewData);

        const taskLembrete = service.getTaskLembrete(formGroup) as any;

        expect(taskLembrete).toMatchObject(sampleWithNewData);
      });

      it('should return NewTaskLembrete for empty TaskLembrete initial value', () => {
        const formGroup = service.createTaskLembreteFormGroup();

        const taskLembrete = service.getTaskLembrete(formGroup) as any;

        expect(taskLembrete).toMatchObject({});
      });

      it('should return ITaskLembrete', () => {
        const formGroup = service.createTaskLembreteFormGroup(sampleWithRequiredData);

        const taskLembrete = service.getTaskLembrete(formGroup) as any;

        expect(taskLembrete).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ITaskLembrete should not enable id FormControl', () => {
        const formGroup = service.createTaskLembreteFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewTaskLembrete should disable id FormControl', () => {
        const formGroup = service.createTaskLembreteFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
