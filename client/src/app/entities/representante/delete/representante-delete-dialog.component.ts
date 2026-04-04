import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { IRepresentante } from '../representante.model';
import { RepresentanteService } from '../service/representante.service';

@Component({
  templateUrl: './representante-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class RepresentanteDeleteDialogComponent {
  representante?: IRepresentante;

  protected representanteService = inject(RepresentanteService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: string): void {
    this.representanteService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
