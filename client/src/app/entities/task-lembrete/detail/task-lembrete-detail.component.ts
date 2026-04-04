import { Component, inject, input, signal, effect } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import SharedModule from 'app/shared/shared.module';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { AccountService } from 'app/core/auth/account.service';
import { TaskLembreteService } from '../service/task-lembrete.service';
import { ITaskLembrete } from '../task-lembrete.model';

@Component({
  selector: 'jhi-task-lembrete-detail',
  templateUrl: './task-lembrete-detail.component.html',
  imports: [SharedModule, RouterModule, FormatMediumDatetimePipe, FormsModule],
})
export class TaskLembreteDetailComponent {
  taskLembrete = input<ITaskLembrete | null>(null);

  taskState = signal<ITaskLembrete | null>(null);
  replyText = '';
  isSaving = false;

  private readonly accountService = inject(AccountService);
  private readonly taskLembreteService = inject(TaskLembreteService);

  readonly currentAccount = this.accountService.trackCurrentAccount();

  constructor() {
    effect(() => {
      const t = this.taskLembrete();
      if (t) this.taskState.set(t);
    });
  }

  isAssignee(): boolean {
    const t = this.taskState();
    const account = this.currentAccount();
    return !!t && !!account && t.assignedTo?.login === account.login;
  }

  submitReply(): void {
    const t = this.taskState();
    if (!t || !this.replyText.trim()) return;
    this.isSaving = true;
    this.taskLembreteService.reply(t.id, this.replyText.trim()).subscribe({
      next: res => {
        if (res.body) this.taskState.set(res.body);
        this.replyText = '';
        this.isSaving = false;
      },
      error: () => (this.isSaving = false),
    });
  }

  markAsDone(): void {
    const t = this.taskState();
    if (!t) return;
    this.isSaving = true;
    this.taskLembreteService.update({ ...t, status: 'CONCLUIDO' }).subscribe({
      next: res => {
        if (res.body) this.taskState.set(res.body);
        this.isSaving = false;
      },
      error: () => (this.isSaving = false),
    });
  }

  previousState(): void {
    window.history.back();
  }
}
