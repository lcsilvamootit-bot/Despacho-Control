import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { IUser } from 'app/entities/user/user.model';
import { UserService } from 'app/entities/user/service/user.service';
import { StatusTask } from 'app/entities/enumerations/status-task.model';
import { TaskLembreteService } from '../service/task-lembrete.service';
import { ITaskLembrete } from '../task-lembrete.model';
import { TaskLembreteFormGroup, TaskLembreteFormService } from './task-lembrete-form.service';

@Component({
  selector: 'jhi-task-lembrete-update',
  templateUrl: './task-lembrete-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class TaskLembreteUpdateComponent implements OnInit {
  isSaving = false;
  taskLembrete: ITaskLembrete | null = null;
  statusTaskValues = Object.keys(StatusTask);

  usersSharedCollection: IUser[] = [];

  protected dataUtils = inject(DataUtils);
  protected eventManager = inject(EventManager);
  protected taskLembreteService = inject(TaskLembreteService);
  protected taskLembreteFormService = inject(TaskLembreteFormService);
  protected userService = inject(UserService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: TaskLembreteFormGroup = this.taskLembreteFormService.createTaskLembreteFormGroup();

  compareUser = (o1: IUser | null, o2: IUser | null): boolean => this.userService.compareUser(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ taskLembrete }) => {
      this.taskLembrete = taskLembrete;
      if (taskLembrete) {
        this.updateForm(taskLembrete);
      }

      this.loadRelationshipsOptions();
    });
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  setFileData(event: Event, field: string, isImage: boolean): void {
    this.dataUtils.loadFileToForm(event, this.editForm, field, isImage).subscribe({
      error: (err: FileLoadError) =>
        this.eventManager.broadcast(new EventWithContent<AlertError>('despachoControlApp.error', { ...err, key: `error.file.${err.key}` })),
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const taskLembrete = this.taskLembreteFormService.getTaskLembrete(this.editForm);
    if (taskLembrete.id !== null) {
      this.subscribeToSaveResponse(this.taskLembreteService.update(taskLembrete));
    } else {
      this.subscribeToSaveResponse(this.taskLembreteService.create(taskLembrete));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITaskLembrete>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(taskLembrete: ITaskLembrete): void {
    this.taskLembrete = taskLembrete;
    this.taskLembreteFormService.resetForm(this.editForm, taskLembrete);

    this.usersSharedCollection = this.userService.addUserToCollectionIfMissing<IUser>(this.usersSharedCollection, taskLembrete.assignedTo);
  }

  protected loadRelationshipsOptions(): void {
    this.userService
      .query()
      .pipe(map((res: HttpResponse<IUser[]>) => res.body ?? []))
      .pipe(map((users: IUser[]) => this.userService.addUserToCollectionIfMissing<IUser>(users, this.taskLembrete?.assignedTo)))
      .subscribe((users: IUser[]) => (this.usersSharedCollection = users));
  }
}
