import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { IRoleGroup } from '../role-group.model';
import { RoleGroupService } from '../service/role-group.service';

@Component({
  templateUrl: './role-group-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class RoleGroupDeleteDialogComponent {
  roleGroup?: IRoleGroup;

  protected roleGroupService = inject(RoleGroupService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: string): void {
    this.roleGroupService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
