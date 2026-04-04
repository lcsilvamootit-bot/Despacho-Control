import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { IEmpresaProduto } from '../empresa-produto.model';
import { EmpresaProdutoService } from '../service/empresa-produto.service';

@Component({
  templateUrl: './empresa-produto-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class EmpresaProdutoDeleteDialogComponent {
  empresaProduto?: IEmpresaProduto;

  protected empresaProdutoService = inject(EmpresaProdutoService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.empresaProdutoService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
