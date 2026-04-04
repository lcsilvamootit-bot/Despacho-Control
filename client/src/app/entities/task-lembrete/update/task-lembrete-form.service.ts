import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITaskLembrete, NewTaskLembrete } from '../task-lembrete.model';

type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };
type TaskLembreteFormGroupInput = ITaskLembrete | PartialWithRequiredKeyOf<NewTaskLembrete>;

type FormValueOf<T extends ITaskLembrete | NewTaskLembrete> = Omit<T, 'dueDate' | 'repliedAt'> & {
  dueDate?: string | null;
  repliedAt?: string | null;
};

type TaskLembreteFormRawValue = FormValueOf<ITaskLembrete>;
type NewTaskLembreteFormRawValue = FormValueOf<NewTaskLembrete>;
type TaskLembreteFormDefaults = Pick<NewTaskLembrete, 'id' | 'dueDate' | 'isCritical' | 'status'>;

type TaskLembreteFormGroupContent = {
  id: FormControl<TaskLembreteFormRawValue['id'] | NewTaskLembrete['id']>;
  titulo: FormControl<TaskLembreteFormRawValue['titulo']>;
  descricao: FormControl<TaskLembreteFormRawValue['descricao']>;
  dueDate: FormControl<TaskLembreteFormRawValue['dueDate']>;
  status: FormControl<TaskLembreteFormRawValue['status']>;
  isCritical: FormControl<TaskLembreteFormRawValue['isCritical']>;
  assignedTo: FormControl<TaskLembreteFormRawValue['assignedTo']>;
};

export type TaskLembreteFormGroup = FormGroup<TaskLembreteFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class TaskLembreteFormService {
  createTaskLembreteFormGroup(taskLembrete: TaskLembreteFormGroupInput = { id: null }): TaskLembreteFormGroup {
    const raw = this.convertToRaw({ ...this.getFormDefaults(), ...taskLembrete });
    return new FormGroup<TaskLembreteFormGroupContent>({
      id: new FormControl({ value: raw.id, disabled: true }, { nonNullable: true, validators: [Validators.required] }),
      titulo: new FormControl(raw.titulo, { validators: [Validators.required] }),
      descricao: new FormControl(raw.descricao),
      dueDate: new FormControl(raw.dueDate, { validators: [Validators.required] }),
      status: new FormControl(raw.status, { validators: [Validators.required] }),
      isCritical: new FormControl(raw.isCritical),
      assignedTo: new FormControl(raw.assignedTo, { validators: [Validators.required] }),
    });
  }

  getTaskLembrete(form: TaskLembreteFormGroup): ITaskLembrete | NewTaskLembrete {
    return this.convertFromRaw(form.getRawValue() as TaskLembreteFormRawValue | NewTaskLembreteFormRawValue);
  }

  resetForm(form: TaskLembreteFormGroup, taskLembrete: TaskLembreteFormGroupInput): void {
    const raw = this.convertToRaw({ ...this.getFormDefaults(), ...taskLembrete });
    form.reset({ ...raw, id: { value: raw.id, disabled: true } } as any);
  }

  private getFormDefaults(): TaskLembreteFormDefaults {
    return { id: null, dueDate: dayjs(), isCritical: false, status: 'PENDENTE' };
  }

  private convertFromRaw(raw: TaskLembreteFormRawValue | NewTaskLembreteFormRawValue): ITaskLembrete | NewTaskLembrete {
    return {
      ...raw,
      dueDate: dayjs(raw.dueDate, DATE_TIME_FORMAT),
      repliedAt: raw.repliedAt ? dayjs(raw.repliedAt, DATE_TIME_FORMAT) : undefined,
    };
  }

  private convertToRaw(t: ITaskLembrete | (Partial<NewTaskLembrete> & TaskLembreteFormDefaults)): TaskLembreteFormRawValue | PartialWithRequiredKeyOf<NewTaskLembreteFormRawValue> {
    return {
      ...t,
      dueDate: t.dueDate ? t.dueDate.format(DATE_TIME_FORMAT) : undefined,
      repliedAt: (t as ITaskLembrete).repliedAt ? (t as ITaskLembrete).repliedAt!.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
