import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ITaskLembrete } from '../task-lembrete.model';
import { TaskLembreteService } from '../service/task-lembrete.service';

@Component({
  templateUrl: './task-lembrete-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class TaskLembreteDeleteDialogComponent {
  taskLembrete?: ITaskLembrete;

  protected taskLembreteService = inject(TaskLembreteService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: string): void {
    this.taskLembreteService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
