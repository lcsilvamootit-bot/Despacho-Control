import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { IContato } from '../contato.model';
import { ContatoService } from '../service/contato.service';

@Component({
  templateUrl: './contato-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class ContatoDeleteDialogComponent {
  contato?: IContato;

  protected contatoService = inject(ContatoService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: string): void {
    this.contatoService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
