import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ILicenca } from '../licenca.model';
import { LicencaService } from '../service/licenca.service';

@Component({
  templateUrl: './licenca-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class LicencaDeleteDialogComponent {
  licenca?: ILicenca;

  protected licencaService = inject(LicencaService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: string): void {
    this.licencaService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
