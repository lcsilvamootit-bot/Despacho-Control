import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { IDiretor } from '../diretor.model';
import { DiretorService } from '../service/diretor.service';

@Component({
  templateUrl: './diretor-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class DiretorDeleteDialogComponent {
  diretor?: IDiretor;

  protected diretorService = inject(DiretorService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: string): void {
    this.diretorService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
