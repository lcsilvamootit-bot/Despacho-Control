import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { IRoleItem } from '../role-item.model';
import { RoleItemService } from '../service/role-item.service';

@Component({
  templateUrl: './role-item-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class RoleItemDeleteDialogComponent {
  roleItem?: IRoleItem;

  protected roleItemService = inject(RoleItemService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: string): void {
    this.roleItemService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
